import { describe, expect, test } from 'vitest'

import { BURN_LIFE_SECONDS, burnHint, burnProgress } from '@/lib/burn/progress'

describe('burnProgress', () => {
  test('처음 3초 동안은 그대로다', () => {
    expect(burnProgress(0)).toBe(0)
    expect(burnProgress(2.9)).toBe(0)
    expect(burnProgress(3)).toBe(0)
  })

  test('1분 시점에는 아직 대부분 남아 있다', () => {
    expect(burnProgress(60)).toBeGreaterThan(0)
    expect(burnProgress(60)).toBeLessThan(0.3)
  })

  test('처음에는 느리고 끝으로 갈수록 빠르다', () => {
    const early = burnProgress(63) - burnProgress(33)
    const late = burnProgress(178) - burnProgress(148)
    expect(late).toBeGreaterThan(early)
  })

  test('3분이 되면 다 탄다', () => {
    expect(burnProgress(BURN_LIFE_SECONDS)).toBe(1)
    expect(burnProgress(999)).toBe(1)
  })
})

describe('burnHint', () => {
  test('상태에 맞는 짧은 문장을 보여준다', () => {
    expect(burnHint(1, false)).toBe('곧 모서리부터 천천히 타들어 갑니다.')
    expect(burnHint(40, false)).toBe('천천히 타들어 가는 중입니다. 약 2분 뒤 사라집니다.')
    expect(burnHint(150, false)).toBe('곧 다 타서 사라집니다.')
    expect(burnHint(40, true)).toBe('태우는 중입니다.')
  })
})
