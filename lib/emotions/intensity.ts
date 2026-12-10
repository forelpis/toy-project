// The emotion's size (1–10). The bubble moves continuously while dragging; storage rounds to an integer.
import { MAX_INTENSITY, MIN_INTENSITY } from '@/lib/emotions/selection'

export type IntensityBand = '약한 편' | '중간쯤' | '강한 편'

// Size shown before the user has set one: small and faint, waiting for input.
export const UNSET_DISPLAY_INTENSITY = 2.2

// How long the number and word stay after the last change.
export const INTENSITY_READOUT_MS = 1400

// Pixels of vertical drag per step. Horizontal drag counts a little, so a diagonal pull still works.
const DRAG_PX_PER_STEP = 15
const DRAG_X_WEIGHT = 0.4

export const clampIntensity = (value: number): number =>
  Math.max(MIN_INTENSITY, Math.min(MAX_INTENSITY, value))

export const intensityBand = (value: number): IntensityBand => {
  const n = Math.round(value)
  if (n <= 3) return '약한 편'
  if (n <= 7) return '중간쯤'
  return '강한 편'
}

// dy is screen-space (down is positive), so pulling up grows the bubble.
export const intensityFromDrag = ({ start, dx, dy }: { start: number; dx: number; dy: number }): number =>
  clampIntensity(start + (-dy + dx * DRAG_X_WEIGHT) / DRAG_PX_PER_STEP)

export const stepIntensity = (current: number | null, direction: 1 | -1): number =>
  current === null ? MIN_INTENSITY : clampIntensity(Math.round(current) + direction)

export const sizeBubbleRadius = (value: number): number => 22 + value * 5.6

export const sizeLabelStyle = (value: number) => {
  const k = (value - MIN_INTENSITY) / (MAX_INTENSITY - MIN_INTENSITY)
  return { fontSize: `${(13 + k * 6).toFixed(1)}px`, fontWeight: Math.round(400 + k * 400) }
}
