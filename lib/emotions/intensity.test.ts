import { describe, expect, test } from 'vitest'

import {
  clampIntensity,
  intensityBand,
  intensityFromDrag,
  sizeBubbleRadius,
  stepIntensity,
} from '@/lib/emotions/intensity'

describe('감정의 크기', () => {
  test('1 미만이나 10 초과로 가지 않는다', () => {
    expect(clampIntensity(-3)).toBe(1)
    expect(clampIntensity(14)).toBe(10)
    expect(clampIntensity(4.2)).toBe(4.2)
  })

  test('말은 1–3 약한 편, 4–7 중간쯤, 8–10 강한 편이다', () => {
    expect([1, 2, 3].map(intensityBand)).toEqual(['약한 편', '약한 편', '약한 편'])
    expect([4, 5, 6, 7].map(intensityBand)).toEqual(['중간쯤', '중간쯤', '중간쯤', '중간쯤'])
    expect([8, 9, 10].map(intensityBand)).toEqual(['강한 편', '강한 편', '강한 편'])
    // Continuous values while dragging follow the rounded integer.
    expect(intensityBand(3.4)).toBe('약한 편')
    expect(intensityBand(7.6)).toBe('강한 편')
  })

  test('위로 끌면 커지고 아래로 끌면 작아진다', () => {
    const up = intensityFromDrag({ start: 5, dx: 0, dy: -60 })
    const down = intensityFromDrag({ start: 5, dx: 0, dy: 60 })
    expect(up).toBeGreaterThan(5)
    expect(down).toBeLessThan(5)
    expect(intensityFromDrag({ start: 9, dx: 0, dy: -500 })).toBe(10)
    expect(intensityFromDrag({ start: 2, dx: 0, dy: 500 })).toBe(1)
  })

  test('화살표 키는 정수 한 칸씩 바꾸고, 처음이면 1이나 1에서 시작한다', () => {
    expect(stepIntensity(5, 1)).toBe(6)
    expect(stepIntensity(5.6, -1)).toBe(5)
    expect(stepIntensity(10, 1)).toBe(10)
    expect(stepIntensity(1, -1)).toBe(1)
    expect(stepIntensity(null, 1)).toBe(1)
    expect(stepIntensity(null, -1)).toBe(1)
  })

  test('방울 반지름은 크기가 커질수록 커진다', () => {
    expect(sizeBubbleRadius(10)).toBeGreaterThan(sizeBubbleRadius(1))
  })
})
