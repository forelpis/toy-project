import { describe, expect, test } from 'vitest'

import { evaluateConcentration, familiesOf } from './emotion-concentration'

const rec = (user: string, emotion_level: string, emotion_id: string) => ({ user_id: user, emotion_level, emotion_id })

describe('familiesOf', () => {
  test('태그는 속한 대분류 전부, 중분류는 그 대분류, 대분류는 자기 자신이다', () => {
    expect(familiesOf('tag', 'worried')).toEqual(['fear'])
    expect(familiesOf('group', 'fear.worry')).toEqual(['fear'])
    expect(familiesOf('family', 'sadness')).toEqual(['sadness'])
    expect(familiesOf('tag', 'unknown')).toEqual([])
  })
})

describe('evaluateConcentration', () => {
  test('기록 5건 미만인 사용자는 대상에서 빠지고, 10명 미만이면 사용자 부족으로 실패한다', () => {
    const records = [
      ...Array.from({ length: 5 }, () => rec('a', 'family', 'fear')),
      ...Array.from({ length: 4 }, () => rec('b', 'family', 'fear')),
    ]
    expect(evaluateConcentration(records)).toEqual({ users: 1, median: 1, verdict: 'FAIL: insufficient users' })
  })

  test('사용자별 최다 대분류 비율의 중앙값이 50% 이하이면 통과한다', () => {
    const balanced = (u: string) => [
      rec(u, 'family', 'fear'),
      rec(u, 'family', 'fear'),
      rec(u, 'family', 'sadness'),
      rec(u, 'family', 'joy'),
      rec(u, 'family', 'peace'),
    ]
    const records = Array.from({ length: 10 }, (_, i) => balanced(`u${i}`)).flat()
    expect(evaluateConcentration(records)).toEqual({ users: 10, median: 0.4, verdict: 'PASS' })
  })

  test('치우친 사용자가 많으면 실패한다', () => {
    const skewed = (u: string) => Array.from({ length: 5 }, () => rec(u, 'family', 'fear'))
    const records = Array.from({ length: 10 }, (_, i) => skewed(`u${i}`)).flat()
    expect(evaluateConcentration(records)).toEqual({ users: 10, median: 1, verdict: 'FAIL' })
  })
})
