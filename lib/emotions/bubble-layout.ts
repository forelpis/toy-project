// Packs emotion bubbles into an organic clump: biggest first at the centre, the rest spiralling
// outward. Radius comes from label length plus a small per-key jitter, so the clump is not a grid.
// Deterministic for the same keys and width.

export type BubbleInput = { key: string; label: string; stop?: boolean }
export type PlacedBubble = { key: string; cx: number; cy: number; r: number; seed: number }

const GAP = 3
const TOP_PAD = 14
const SIDE_PAD = 6
const WIDE_STRETCH = 1.6
const NARROW_WIDTH = 460

export const hashKey = (s: string): number => {
  let h = 7
  for (const c of s) h = (h * 31 + c.charCodeAt(0)) | 0
  return Math.abs(h)
}

const radiusOf = ({ label, stop }: BubbleInput, seed: number) => {
  const base = stop ? 46 : Math.min(58, Math.max(33, 21 + [...label].length * 6))
  return base + (seed % 7) - 3
}

export const layoutBubbles = (
  items: readonly BubbleInput[],
  width: number,
): { bubbles: PlacedBubble[]; height: number } => {
  if (!items.length) return { bubbles: [], height: 0 }

  const stretch = width < NARROW_WIDTH ? 1 : WIDE_STRETCH
  const sized = items.map((it) => {
    const seed = hashKey(it.key)
    return { key: it.key, seed, r: radiusOf(it, seed), x: 0, y: 0 }
  })

  const placed: typeof sized = []
  for (const it of [...sized].sort((a, b) => b.r - a.r)) {
    if (placed.length) {
      for (let k = 1; k < 6000; k++) {
        const angle = k * 0.29 + (it.seed % 13) * 0.21
        const dist = k * 0.8
        const x = Math.cos(angle) * dist * stretch
        const y = Math.sin(angle) * dist
        if (placed.every((p) => Math.hypot(p.x - x, p.y - y) >= p.r + it.r + GAP)) {
          it.x = x
          it.y = y
          break
        }
      }
    }
    placed.push(it)
  }

  const minX = Math.min(...sized.map((i) => i.x - i.r))
  const maxX = Math.max(...sized.map((i) => i.x + i.r))
  const minY = Math.min(...sized.map((i) => i.y - i.r))
  const maxY = Math.max(...sized.map((i) => i.y + i.r))
  const scale = Math.min(1, (width - SIDE_PAD * 2) / (maxX - minX))
  const offsetX = (width - (maxX - minX) * scale) / 2

  return {
    bubbles: sized.map((i) => ({
      key: i.key,
      seed: i.seed,
      cx: offsetX + (i.x - minX) * scale,
      cy: TOP_PAD + (i.y - minY) * scale,
      r: i.r * scale,
    })),
    height: (maxY - minY) * scale + TOP_PAD * 2,
  }
}
