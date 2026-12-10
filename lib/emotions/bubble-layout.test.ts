import { describe, expect, test } from 'vitest'

import { layoutBubbles } from '@/lib/emotions/bubble-layout'

const items = Array.from({ length: 10 }, (_, i) => ({
  key: `k${i}`,
  label: '가'.repeat((i % 5) + 2),
}))

describe('layoutBubbles', () => {
  test.each([390 - 32, 560])('폭 %ipx 안에 모든 방울이 들어간다', (width) => {
    const { bubbles } = layoutBubbles(items, width)
    for (const b of bubbles) {
      expect(b.cx - b.r).toBeGreaterThanOrEqual(0)
      expect(b.cx + b.r).toBeLessThanOrEqual(width)
    }
  })

  test('방울끼리 거의 겹치지 않는다', () => {
    const { bubbles } = layoutBubbles(items, 560)
    for (const a of bubbles)
      for (const b of bubbles) {
        if (a === b) continue
        expect(Math.hypot(a.cx - b.cx, a.cy - b.cy)).toBeGreaterThanOrEqual(a.r + b.r - 4)
      }
  })

  test('같은 입력이면 같은 배치가 나온다', () => {
    expect(layoutBubbles(items, 500)).toEqual(layoutBubbles(items, 500))
  })

  test('높이는 모든 방울을 담는다', () => {
    const { bubbles, height } = layoutBubbles(items, 400)
    expect(Math.max(...bubbles.map((b) => b.cy + b.r))).toBeLessThanOrEqual(height)
  })
})
