// Post-release check for docs/specs/write-and-burn/spec.md.
//
// For every user with at least 5 emotion records in the 30 days after release, take the share of
// their records that fall in their most-chosen family. PASS when the median of those shares is
// 50% or less across at least 10 users.
//
// A tag in several families counts once for each of them. A group counts as its family; a family
// counts as itself.
//
// Run (reads every user's records, so it needs the service role key; never ship it to a browser):
//   RELEASE_DATE=2027-01-15 SUPABASE_URL=... SUPABASE_SERVICE_ROLE_KEY=... \
//     bun docs/specs/write-and-burn/checks/emotion-concentration.ts
import { createClient } from '@supabase/supabase-js'

import { EMOTION_FAMILIES, getEmotionTagPaths, isEmotionTagId } from '../../../../lib/emotions/taxonomy'

const PERIOD_DAYS = 30
const MIN_RECORDS = 5
const MIN_USERS = 10
const MAX_MEDIAN_SHARE = 0.5
const PAGE_SIZE = 1000

export type EmotionRecordRow = { user_id: string; emotion_level: string; emotion_id: string }

export type ConcentrationResult = {
  users: number
  median: number | null
  verdict: 'PASS' | 'FAIL' | 'FAIL: insufficient users'
}

export const familiesOf = (level: string, id: string): string[] => {
  if (level === 'family') return EMOTION_FAMILIES.some((f) => f.id === id) ? [id] : []
  if (level === 'group') {
    const family = EMOTION_FAMILIES.find((f) => f.groups.some((g) => g.id === id))
    return family ? [family.id] : []
  }
  if (level === 'tag' && isEmotionTagId(id)) {
    return [...new Set(getEmotionTagPaths(id).map((p) => p.family.id))]
  }
  return []
}

const median = (values: number[]): number => {
  const sorted = [...values].sort((a, b) => a - b)
  const mid = Math.floor(sorted.length / 2)
  return sorted.length % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2
}

export const evaluateConcentration = (records: readonly EmotionRecordRow[]): ConcentrationResult => {
  const byUser = new Map<string, EmotionRecordRow[]>()
  for (const r of records) {
    const rows = byUser.get(r.user_id)
    if (rows) rows.push(r)
    else byUser.set(r.user_id, [r])
  }

  const shares: number[] = []
  for (const rows of byUser.values()) {
    if (rows.length < MIN_RECORDS) continue
    const counts = new Map<string, number>()
    for (const r of rows) {
      for (const family of familiesOf(r.emotion_level, r.emotion_id)) {
        counts.set(family, (counts.get(family) ?? 0) + 1)
      }
    }
    shares.push(Math.max(0, ...counts.values()) / rows.length)
  }

  const result = shares.length ? median(shares) : null
  if (shares.length < MIN_USERS) return { users: shares.length, median: result, verdict: 'FAIL: insufficient users' }
  return { users: shares.length, median: result, verdict: result! <= MAX_MEDIAN_SHARE ? 'PASS' : 'FAIL' }
}

const requireEnv = (name: string): string => {
  const value = process.env[name]
  if (!value) throw new Error(`Missing environment variable ${name}`)
  return value
}

async function main() {
  const release = new Date(`${requireEnv('RELEASE_DATE')}T00:00:00+09:00`)
  if (Number.isNaN(release.getTime())) throw new Error('RELEASE_DATE must be YYYY-MM-DD')
  const end = new Date(release.getTime() + PERIOD_DAYS * 24 * 60 * 60 * 1000)
  const supabase = createClient(requireEnv('SUPABASE_URL'), requireEnv('SUPABASE_SERVICE_ROLE_KEY'), {
    auth: { persistSession: false },
  })

  const records: EmotionRecordRow[] = []
  for (let from = 0; ; from += PAGE_SIZE) {
    const { data, error } = await supabase
      .from('emotion_records')
      .select('user_id, emotion_level, emotion_id')
      .gte('written_at', release.toISOString())
      .lt('written_at', end.toISOString())
      .order('id')
      .range(from, from + PAGE_SIZE - 1)
    if (error) throw new Error(error.message)
    records.push(...data)
    if (data.length < PAGE_SIZE) break
  }

  const { users, median: share, verdict } = evaluateConcentration(records)
  console.log(`period: ${release.toISOString()} – ${end.toISOString()}`)
  console.log(`users (>= ${MIN_RECORDS} records): ${users}`)
  console.log(`median top-family share: ${share === null ? 'n/a' : `${(share * 100).toFixed(1)}%`}`)
  console.log(verdict)
}

if (import.meta.main) {
  main().catch((error: unknown) => {
    console.error(error instanceof Error ? error.message : error)
    process.exit(1)
  })
}
