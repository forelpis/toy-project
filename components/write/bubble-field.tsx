'use client'

import { useEffect, useMemo, useRef, useState } from 'react'

import { layoutBubbles } from '@/lib/emotions/bubble-layout'
import type { BubbleAction, EmotionBubble } from '@/lib/emotions/picker'
import { useReducedMotion } from '@/lib/use-reduced-motion'
import { cn } from '@/lib/utils'

const GOO_PAD = 24
const DRIFT_PX = 3.4
const RELAYOUT_THRESHOLD_PX = 4
const FALLBACK_WIDTH = 520

type Props = {
  bubbles: EmotionBubble[]
  onAction: (action: BubbleAction) => void
}

// Emotion bubbles clumped together and drifting slowly. Each bubble is a real toggle button;
// the gooey discs behind them are decoration only.
export function BubbleField({ bubbles, onAction }: Props) {
  const rootRef = useRef<HTMLDivElement>(null)
  const discRefs = useRef(new Map<string, HTMLDivElement>())
  const labelRefs = useRef(new Map<string, HTMLButtonElement>())
  const hoverRef = useRef(new Map<string, { now: number; target: number }>())
  const [width, setWidth] = useState(0)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    const el = rootRef.current
    if (!el) return
    // Width can read 0 before layout (or in tests); fall back to a typical column width.
    setWidth(el.clientWidth || FALLBACK_WIDTH)
    if (typeof ResizeObserver === 'undefined') return
    const observer = new ResizeObserver(() => {
      const next = el.clientWidth
      if (!next) return
      setWidth((prev) => (Math.abs(next - prev) > RELAYOUT_THRESHOLD_PX ? next : prev))
    })
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  // Layout depends only on which bubbles are shown, not on which one is selected.
  const signature = bubbles.map((b) => `${b.key}${b.stop ? '!' : ''}:${b.label}`).join('|')
  const layout = useMemo(
    () => (width ? layoutBubbles(bubbles, width) : null),
    // eslint-disable-next-line react-hooks/exhaustive-deps -- signature captures what layout reads
    [signature, width],
  )

  useEffect(() => {
    let frame = 0
    const tick = (t: number) => {
      for (const b of layout?.bubbles ?? []) {
        const disc = discRefs.current.get(b.key)
        const label = labelRefs.current.get(b.key)
        if (!disc || !label) continue
        const hover = hoverRef.current.get(b.key) ?? { now: 0, target: 0 }
        hover.now += (hover.target - hover.now) * 0.15
        hoverRef.current.set(b.key, hover)
        const w = 0.00042 + (b.seed % 5) * 0.00007
        const amp = reducedMotion ? 0 : DRIFT_PX
        const dx = amp * Math.sin(t * w + b.seed)
        const dy = amp * Math.cos(t * w * 1.17 + b.seed * 0.7)
        const breathe = reducedMotion ? 0 : 0.03 * Math.sin(t * w * 1.8 + b.seed)
        disc.style.transform = `translate(${dx}px, ${dy}px) scale(${1 + breathe + hover.now * 0.07})`
        label.style.transform = `translate(${dx}px, ${dy}px)`
      }
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [layout, reducedMotion])

  const placed = new Map(layout?.bubbles.map((b) => [b.key, b]))
  const setHover = (key: string, target: number) => {
    const hover = hoverRef.current.get(key) ?? { now: 0, target: 0 }
    hover.target = target
    hoverRef.current.set(key, hover)
  }

  return (
    <div
      ref={rootRef}
      className="relative min-h-32 transition-[height] duration-300 [overflow-clip-margin:6px] overflow-x-clip"
      style={{ height: layout?.height }}
    >
      <div className="bubble-goo" aria-hidden="true">
        {bubbles.map((b, i) => {
          const p = placed.get(b.key)
          if (!p) return null
          return (
            <div
              key={`${signature}:${b.key}`}
              className="absolute will-change-transform"
              style={{
                left: p.cx - p.r + GOO_PAD,
                top: p.cy - p.r + GOO_PAD,
                width: p.r * 2,
                height: p.r * 2,
              }}
              ref={(el) => {
                if (el) discRefs.current.set(b.key, el)
                else discRefs.current.delete(b.key)
              }}
            >
              <div
                className="bubble-disc"
                data-on={b.on || undefined}
                data-stop={b.stop || undefined}
                style={{ '--delay': `${i * 35}ms` } as React.CSSProperties}
              />
            </div>
          )
        })}
      </div>
      <div className="absolute inset-0">
        {bubbles.map((b, i) => {
          const p = placed.get(b.key)
          if (!p) return null
          return (
            <button
              key={`${signature}:${b.key}`}
              type="button"
              aria-pressed={b.on}
              ref={(el) => {
                if (el) labelRefs.current.set(b.key, el)
                else labelRefs.current.delete(b.key)
              }}
              onClick={() => onAction(b.action)}
              onPointerEnter={() => setHover(b.key, 1)}
              onPointerLeave={() => setHover(b.key, 0)}
              onFocus={() => setHover(b.key, 1)}
              onBlur={() => setHover(b.key, 0)}
              className={cn(
                'bubble-label absolute flex cursor-pointer flex-col items-center justify-center rounded-full p-1.5 text-center text-sm leading-tight break-keep text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
                b.on && 'font-semibold text-primary-foreground',
              )}
              style={
                {
                  left: p.cx - p.r,
                  top: p.cy - p.r,
                  width: p.r * 2,
                  height: p.r * 2,
                  '--delay': `${i * 35}ms`,
                } as React.CSSProperties
              }
            >
              {b.stop ? (
                <>
                  <span>{b.label}</span>{' '}
                  <small className={cn('text-[11px] font-normal', b.on ? 'text-inherit' : 'text-muted-foreground')}>
                    정도로 할게요
                  </small>
                </>
              ) : (
                b.label
              )}
            </button>
          )
        })}
      </div>
    </div>
  )
}
