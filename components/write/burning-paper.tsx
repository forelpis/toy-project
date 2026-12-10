'use client'

import { useCallback, useEffect, useRef, useState } from 'react'

import { Button } from '@/components/ui/button'
import { BURN_LIFE_SECONDS, BURN_NOW_MS, burnHint, burnProgress, smoothstep } from '@/lib/burn/progress'

// Four corners char at slightly different speeds; meeting around the middle covers the sheet.
const CORNERS: readonly [string, number][] = [
  ['0% 0%', 1.0],
  ['100% 0%', 0.9],
  ['0% 100%', 0.96],
  ['100% 100%', 1.1],
]
const REACH = 56 // % of the diagonal
// The hint and the end check run once a second; the char edge itself is drawn every frame.
const TICK_MS = 1000
const GONE_DELAY_MS = 150

type Props = {
  text: string
  meta: string
  // performance.now() when the user finished writing. Elapsed time is measured from here,
  // so a throttled background tab is already at the right state when it comes back.
  startedAt: number
  onGone: () => void
}

const timeIsUp = (startedAt: number) => (performance.now() - startedAt) / 1000 >= BURN_LIFE_SECONDS

export function BurningPaper({ text, meta, startedAt, onGone }: Props) {
  const paperRef = useRef<HTMLElement>(null)
  const charRef = useRef<HTMLDivElement>(null)
  const tintRef = useRef<HTMLDivElement>(null)
  const textRef = useRef<HTMLParagraphElement>(null)
  const progress = useRef(0)
  const [burningNow, setBurningNow] = useState(false)
  const burningNowRef = useRef(false)
  const [hint, setHint] = useState(() => burnHint(0, false))
  const goneRef = useRef(false)

  const paint = useCallback((p: number, flare: boolean) => {
    progress.current = p
    const paper = paperRef.current
    if (!paper || !charRef.current || !tintRef.current || !textRef.current) return
    const fade = Math.min(1, p * 25)
    const mask = CORNERS.map(([at, k]) => {
      const a = p * k * REACH
      return `radial-gradient(circle at ${at}, transparent ${a}%, #000 ${a + 0.6}%)`
    }).join(',')
    paper.style.maskImage = p > 0 ? mask : 'none'
    paper.style.webkitMaskImage = paper.style.maskImage
    paper.style.maskComposite = 'intersect'
    paper.style.setProperty('-webkit-mask-composite', 'source-in')
    const glow = flare ? 1 : 0.85
    charRef.current.style.background =
      p > 0
        ? CORNERS.map(([at, k]) => {
            const a = p * k * REACH
            return `radial-gradient(circle at ${at}, rgba(255,150,50,${glow * fade}) ${a}%, rgba(45,25,10,${0.92 * fade}) ${a + 1.4}%, rgba(95,58,25,${0.6 * fade}) ${a + 4.5}%, rgba(160,115,60,${0.28 * fade}) ${a + 11}%, rgba(160,115,60,0) ${a + 20}%)`
          }).join(',')
        : 'none'
    tintRef.current.style.opacity = String(Math.min(0.55, p * 0.9))
    textRef.current.style.opacity = String(1 - p * 0.55)
  }, [])

  const finish = useCallback(() => {
    if (goneRef.current) return
    goneRef.current = true
    setTimeout(onGone, GONE_DELAY_MS)
  }, [onGone])

  // Slow burn, driven by elapsed time rather than frame count.
  useEffect(() => {
    const elapsed = () => (performance.now() - startedAt) / 1000
    const step = () => {
      if (burningNowRef.current || goneRef.current) return
      paint(burnProgress(elapsed()), false)
      setHint(burnHint(elapsed(), false))
      if (timeIsUp(startedAt)) finish()
    }
    let frame = 0
    const draw = () => {
      if (!burningNowRef.current && !goneRef.current) paint(burnProgress(elapsed()), false)
      frame = requestAnimationFrame(draw)
    }
    step()
    frame = requestAnimationFrame(draw)
    const id = setInterval(step, TICK_MS)
    document.addEventListener('visibilitychange', step)
    return () => {
      cancelAnimationFrame(frame)
      clearInterval(id)
      document.removeEventListener('visibilitychange', step)
    }
  }, [startedAt, paint, finish])

  const burnNow = () => {
    if (burningNowRef.current) return
    burningNowRef.current = true
    setBurningNow(true)
    setHint(burnHint(0, true))
    const from = progress.current
    const t0 = performance.now()
    const frame = (t: number) => {
      const k = Math.min(1, (t - t0) / BURN_NOW_MS)
      paint(from + (1 - from) * smoothstep(k), true)
      if (k < 1) requestAnimationFrame(frame)
      else finish()
    }
    requestAnimationFrame(frame)
    // rAF pauses in background tabs; make sure the burn still completes on time.
    setTimeout(finish, BURN_NOW_MS + 100)
  }

  return (
    <>
      <div className="relative">
        <article
          ref={paperRef}
          aria-label="타고 있는 글"
          className="relative min-h-55 rounded-[4px] bg-paper px-5.5 pt-5.5 pb-6.5 text-paper-ink shadow-[0_1px_2px_oklch(0_0_0/6%),0_6px_20px_oklch(0_0_0/5%)]"
        >
          <div ref={tintRef} className="paper-tint" />
          <div className="relative mb-3 text-xs text-paper-ink/60">{meta}</div>
          <p ref={textRef} className="relative m-0 text-[15px] leading-[1.85] whitespace-pre-wrap">
            {text}
          </p>
          <div ref={charRef} className="paper-char" />
        </article>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <p className="m-0 text-[13px] leading-relaxed text-muted-foreground" aria-live="polite">
          {hint}
        </p>
        <Button size="lg" disabled={burningNow} onClick={burnNow}>
          지금 태우기
        </Button>
      </div>
    </>
  )
}
