import { describe, expect, test } from 'vitest'

import { getEmotionSelectionLabel, parseEmotionSelection } from '@/lib/emotions/selection'

describe('parseEmotionSelection', () => {
  test('태그, 중분류, 대분류 단계를 모두 받는다', () => {
    expect(parseEmotionSelection({ level: 'tag', id: 'worried', intensity: 5 })).toEqual({
      level: 'tag',
      id: 'worried',
      intensity: 5,
    })
    expect(parseEmotionSelection({ level: 'group', id: 'fear.worry', intensity: 1 })).toEqual({
      level: 'group',
      id: 'fear.worry',
      intensity: 1,
    })
    expect(parseEmotionSelection({ level: 'family', id: 'fear', intensity: 10 })).toEqual({
      level: 'family',
      id: 'fear',
      intensity: 10,
    })
  })

  test('단계와 id가 맞지 않으면 거부한다', () => {
    expect(parseEmotionSelection({ level: 'tag', id: 'fear', intensity: 5 })).toBeNull()
    expect(parseEmotionSelection({ level: 'family', id: 'worried', intensity: 5 })).toBeNull()
    expect(parseEmotionSelection({ level: 'group', id: 'nope', intensity: 5 })).toBeNull()
    expect(parseEmotionSelection({ level: 'mood', id: 'fear', intensity: 5 })).toBeNull()
  })

  test('감정의 크기는 1–10 정수만 받는다', () => {
    for (const intensity of [0, 11, 5.5, Number.NaN, '5', null]) {
      expect(parseEmotionSelection({ level: 'tag', id: 'worried', intensity })).toBeNull()
    }
  })

  test('객체가 아니거나 여분의 본문 필드가 있어도 감정 값만 남긴다', () => {
    expect(parseEmotionSelection(null)).toBeNull()
    expect(parseEmotionSelection('worried')).toBeNull()
    expect(
      parseEmotionSelection({ level: 'tag', id: 'worried', intensity: 3, body: '비밀' }),
    ).toEqual({ level: 'tag', id: 'worried', intensity: 3 })
  })
})

describe('getEmotionSelectionLabel', () => {
  test('단계별 라벨을 돌려준다', () => {
    expect(getEmotionSelectionLabel({ level: 'tag', id: 'worried' })).toBe('걱정되는')
    expect(getEmotionSelectionLabel({ level: 'group', id: 'fear.worry' })).toBe('걱정')
    expect(getEmotionSelectionLabel({ level: 'family', id: 'fear' })).toBe('두려움·불안')
  })
})
