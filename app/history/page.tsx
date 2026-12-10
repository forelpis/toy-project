import type { Metadata } from 'next'
import Link from 'next/link'
import { redirect } from 'next/navigation'

import { buttonVariants } from '@/components/ui/button'
import { groupRecordsByDay } from '@/lib/emotions/history'
import { createClient } from '@/lib/supabase/server'

export const metadata: Metadata = {
  title: '감정 기록 · 구석',
}

const LIMIT = 200

// The emotions the user left behind, newest first. Only the emotion, its size and the time were
// ever stored; the writing itself is gone, so there is nothing else to show.
export default async function HistoryPage() {
  const supabase = await createClient()
  const { data } = await supabase.auth.getClaims()
  if (!data?.claims) redirect('/auth/login?next=/history')

  const { data: rows, error } = await supabase
    .from('emotion_records')
    .select('emotion_level, emotion_id, intensity, written_at')
    .order('written_at', { ascending: false })
    .limit(LIMIT)
  if (error) throw new Error(error.message)

  const days = groupRecordsByDay(rows)

  return (
    <main className="mx-auto flex w-full max-w-xl flex-1 flex-col px-5 pt-7 pb-8 sm:px-6 sm:pt-12">
      <h1 className="text-[22px] leading-snug font-semibold tracking-tight">감정 기록</h1>
      <p className="mt-1.5 text-sm leading-relaxed break-keep text-muted-foreground">
        태우고 남은 감정과 그 크기입니다. 적은 글은 남아 있지 않습니다.
      </p>

      {days.length === 0 ? (
        <div className="mt-10 flex flex-col items-start gap-4">
          <p className="text-sm text-muted-foreground">아직 남은 감정 기록이 없습니다.</p>
          <Link href="/" className={buttonVariants({ size: 'lg' })}>
            감정 고르러 가기
          </Link>
        </div>
      ) : (
        <div className="mt-8 flex flex-col gap-8">
          {days.map((day) => (
            <section key={day.key} aria-labelledby={`day-${day.key}`}>
              <h2 id={`day-${day.key}`} className="text-[13px] font-medium text-muted-foreground">
                {day.label}
              </h2>
              <ul className="mt-2 divide-y rounded-xl border">
                {day.entries.map((entry) => (
                  <li key={entry.key} className="flex items-baseline justify-between gap-4 px-4 py-3">
                    <span className="font-medium">{entry.label}</span>
                    <span className="shrink-0 text-[13px] text-muted-foreground tabular-nums">
                      크기 {entry.intensity} · {entry.band}
                      <span className="ml-3">{entry.time}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
          {rows.length === LIMIT && (
            <p className="text-[13px] text-muted-foreground">최근 {LIMIT}개까지만 보여줍니다.</p>
          )}
        </div>
      )}
    </main>
  )
}
