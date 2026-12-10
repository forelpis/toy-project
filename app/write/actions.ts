'use server'

import { parseEmotionSelection, type EmotionSelection } from '@/lib/emotions/selection'
import { createClient } from '@/lib/supabase/server'

export type SaveEmotionRecordResult =
  | { ok: true }
  | { ok: false; reason: 'unauthenticated' | 'invalid' | 'failed' }

// Saves an emotion record when the user finishes writing. The body never reaches the server:
// this action only accepts the emotion, its level and its size.
export async function saveEmotionRecord(input: EmotionSelection): Promise<SaveEmotionRecordResult> {
  const supabase = await createClient()
  const { data } = await supabase.auth.getClaims()
  if (!data?.claims?.sub) return { ok: false, reason: 'unauthenticated' }

  const selection = parseEmotionSelection(input)
  if (!selection) return { ok: false, reason: 'invalid' }

  // user_id and written_at are filled by database defaults; RLS checks the owner.
  const { error } = await supabase.from('emotion_records').insert({
    emotion_level: selection.level,
    emotion_id: selection.id,
    intensity: selection.intensity,
  })
  if (error) {
    console.error('saveEmotionRecord failed', { code: error.code, message: error.message })
    return { ok: false, reason: 'failed' }
  }

  return { ok: true }
}
