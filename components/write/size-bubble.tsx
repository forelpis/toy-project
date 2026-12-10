'use client'

import { useEffect, useRef, useState } from 'react'

import {
  INTENSITY_READOUT_MS,
  UNSET_DISPLAY_INTENSITY,
  intensityBand,
  intensityFromDrag,
  sizeBubbleRadius,
  sizeLabelStyle,
  stepIntensity,
} from '@/lib/emotions/intensity'
import { MAX_INTENSITY, MIN_INTENSITY } from '@/lib/emotions/selection'
import { cn } from '@/lib/utils'

const STAGE_PX = 176
const PULL_FACTOR = 0.12

type Props = {
  label: string
  value: number | null
  onChange: (value: number) => void
}

// The emotion's size, set by stretching the bubble: drag up to grow, down to shrink.
// Arrow keys step it one by one. The number and word show only while it changes.
export function SizeBubble({ label, value, onChange }: Props) {
  const bubbleRef = useRef<HTMLButtonElement>(null)
  const labelRef = useRef<HTMLSpanElement>(null)
  const shown = useRef(value ?? UNSET_DISPLAY_INTENSITY)
  const drag = useRef<{ x: number; y: number; start: number } | null>(null)
  const valueRef = useRef(value)
  const [pull, setPull] = useState<[number, number]>([0, 0])
  const [dragging, setDragging] = useState(false)
  // Drawn size is driven by the animation loop; React only sets the first frame.
  const [initialR] = useState(() => sizeBubbleRadius(value ?? UNSET_DISPLAY_INTENSITY))
  const [readout, setReadout] = useState<number | null>(null)
  const hideTimer = useRef<ReturnType<typeof setTimeout>>(undefined)

  useEffect(() => {
    valueRef.current = value
  }, [value])

  // Ease the drawn size toward the value so it feels elastic, not stepped.
  useEffect(() => {
    let frame = 0
    const tick = () => {
      const target = valueRef.current ?? UNSET_DISPLAY_INTENSITY
      shown.current += (target - shown.current) * 0.22
      const r = sizeBubbleRadius(shown.current)
      if (bubbleRef.current) {
        bubbleRef.current.style.width = `${r * 2}px`
        bubbleRef.current.style.height = `${r * 2}px`
      }
      if (labelRef.current) {
        const style = sizeLabelStyle(shown.current)
        labelRef.current.style.fontSize = style.fontSize
        labelRef.current.style.fontWeight = String(style.fontWeight)
      }
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [])

  useEffect(() => () => clearTimeout(hideTimer.current), [])

  const change = (next: number, keepShowing = false) => {
    onChange(next)
    setReadout(next)
    clearTimeout(hideTimer.current)
    if (!keepShowing) hideTimer.current = setTimeout(() => setReadout(null), INTENSITY_READOUT_MS)
  }

  const endDrag = () => {
    if (!drag.current) return
    drag.current = null
    setDragging(false)
    setPull([0, 0])
    const v = valueRef.current ?? MIN_INTENSITY
    change(Math.round(v * 10) / 10)
  }

  const unset = value === null

  return (
    <div className="flex flex-col items-stretch gap-1 sm:flex-row sm:items-center sm:gap-4.5">
      <div className="grid shrink-0 place-items-center" style={{ height: STAGE_PX, flexBasis: STAGE_PX }}>
        <button
          ref={bubbleRef}
          type="button"
          role="slider"
          aria-label={`${label}, 감정의 크기`}
          aria-valuemin={MIN_INTENSITY}
          aria-valuemax={MAX_INTENSITY}
          aria-valuenow={unset ? undefined : Math.round(value)}
          aria-valuetext={unset ? '아직 정하지 않음' : `${Math.round(value)} ${intensityBand(value)}`}
          data-unset={unset || undefined}
          className={cn(
            'relative grid cursor-grab touch-none place-items-center select-none outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background rounded-full',
            dragging ? 'cursor-grabbing' : 'transition-transform duration-300 ease-[cubic-bezier(.3,1.5,.5,1)]',
          )}
          style={{ width: initialR * 2, height: initialR * 2, transform: `translate(${pull[0]}px, ${pull[1]}px)` }}
          onPointerDown={(e) => {
            try {
              e.currentTarget.setPointerCapture(e.pointerId)
            } catch {}
            const start = valueRef.current ?? MIN_INTENSITY
            drag.current = { x: e.clientX, y: e.clientY, start }
            setDragging(true)
            if (valueRef.current === null) change(MIN_INTENSITY, true)
          }}
          onPointerMove={(e) => {
            if (!drag.current) return
            const dx = e.clientX - drag.current.x
            const dy = e.clientY - drag.current.y
            const next = intensityFromDrag({ start: drag.current.start, dx, dy })
            valueRef.current = next
            change(next, true)
            setPull([dx * PULL_FACTOR, dy * PULL_FACTOR])
          }}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onLostPointerCapture={endDrag}
          onKeyDown={(e) => {
            const dir = e.key === 'ArrowUp' || e.key === 'ArrowRight' ? 1 : e.key === 'ArrowDown' || e.key === 'ArrowLeft' ? -1 : 0
            if (!dir) return
            e.preventDefault()
            change(stepIntensity(valueRef.current, dir))
          }}
        >
          <span className="size-blob absolute inset-0" />
          <span ref={labelRef} className="relative whitespace-nowrap text-primary-foreground">
            {label}
          </span>
        </button>
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-1.5 text-center sm:text-left">
        <p
          className={cn(
            'min-h-7 text-sm text-muted-foreground transition-opacity duration-500',
            readout === null ? 'opacity-0' : 'opacity-100',
          )}
          aria-hidden="true"
          data-testid="size-readout"
        >
          {readout !== null && (
            <>
              <b className="mr-1 text-[22px] font-semibold text-foreground tabular-nums">{Math.round(readout)}</b>
              {intensityBand(readout)}
            </>
          )}
        </p>
        <p className="text-[13px] leading-relaxed text-muted-foreground">
          {unset ? '방울을 위로 끌어 올리면 커지고, 아래로 내리면 작아집니다.' : '위로 끌면 커지고, 아래로 끌면 작아집니다.'}
        </p>
      </div>
    </div>
  )
}
