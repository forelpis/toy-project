import Link from 'next/link'

import { Button, buttonVariants } from '@/components/ui/button'
import type { SaveStatus } from '@/components/write/write-flow'
import { MAX_INTENSITY, MIN_INTENSITY } from '@/lib/emotions/selection'

type Props = {
  emotionLabel: string
  intensity: number
  guest: boolean
  saveStatus: SaveStatus
  onAgain: () => void
}

// The emotion's name, sized and weighted by how big it was.
function EmotionInk({ label, intensity }: { label: string; intensity: number }) {
  const k = (intensity - MIN_INTENSITY) / (MAX_INTENSITY - MIN_INTENSITY)
  return (
    <>
      ‘
      <span
        className="text-foreground"
        style={{ fontSize: `${14 + k * 7}px`, fontWeight: Math.round(300 + k * 500), letterSpacing: `${k * -0.01}em` }}
      >
        {label}
      </span>
      ’
    </>
  )
}

export function GoneStep({ emotionLabel, intensity, guest, saveStatus, onAgain }: Props) {
  const ink = <EmotionInk label={emotionLabel} intensity={intensity} />

  return (
    <div className="flex animate-in flex-col items-center gap-1.5 pt-10 pb-2 text-center duration-900 fade-in slide-in-from-bottom-1">
      <div className="mb-4.5 h-0.5 w-13.5 rounded-full bg-muted-foreground/50" aria-hidden="true" />
      <h1 className="text-[22px] leading-snug font-semibold tracking-tight">다 타서 사라졌습니다</h1>
      {guest ? (
        <>
          <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
            로그인하지 않고 한 번 써 본 것이라, 기록이 전혀 남지 않습니다.
            <br />
            적은 글도, 고른 감정 {ink}도 어디에도 저장되지 않았습니다.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-2.5">
            <Link href="/auth/login" className={buttonVariants({ size: 'lg' })}>
              로그인하고 감정 남기기
            </Link>
            <Link href="/" className={buttonVariants({ size: 'lg', variant: 'outline' })}>
              처음으로
            </Link>
          </div>
        </>
      ) : (
        <>
          <p className="mt-1.5 min-h-6 text-sm leading-relaxed text-muted-foreground" aria-live="polite">
            {saveStatus === 'failed' && <>감정 기록을 남기지 못했습니다. 적은 글은 그대로 사라졌습니다.</>}
            {saveStatus === 'saved' && <>{ink}, 이 감정만 기록해 둘게요.</>}
            {saveStatus === 'pending' && <>{ink}, 감정을 기록하는 중입니다.</>}
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-2.5">
            <Button size="lg" variant="outline" onClick={onAgain}>
              다시 적기
            </Button>
            {saveStatus === 'saved' && (
              <Link href="/history" className={buttonVariants({ size: 'lg', variant: 'ghost' })}>
                감정 기록 보기
              </Link>
            )}
          </div>
        </>
      )}
    </div>
  )
}
