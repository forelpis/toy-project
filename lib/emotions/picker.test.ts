import { describe, expect, test } from 'vitest'

import { buildBubbles } from '@/lib/emotions/picker'
import { EMOTION_FAMILIES } from '@/lib/emotions/taxonomy'

const none = { family: null, group: null, query: '', pick: null }

describe('buildBubbles', () => {
  test('처음에는 대분류 10개가 보인다', () => {
    const view = buildBubbles(none)
    expect(view.mode).toBe('tree')
    expect(view.bubbles).toHaveLength(10)
    expect(view.bubbles.map((b) => b.label)).toEqual(EMOTION_FAMILIES.map((f) => f.label))
    expect(view.bubbles[0].action).toEqual({ type: 'open-family', id: EMOTION_FAMILIES[0].id })
  })

  test('대분류를 열면 중분류와 그 대분류에서 멈추는 방울이 보인다', () => {
    const view = buildBubbles({ ...none, family: 'fear' })
    const stop = view.bubbles.at(-1)!
    expect(stop.stop).toBe(true)
    expect(stop.label).toBe('‘두려움·불안’')
    expect(stop.action).toEqual({ type: 'choose', choice: { level: 'family', id: 'fear' } })
    expect(view.bubbles[0].action).toEqual({ type: 'open-group', id: 'fear.worry' })
  })

  test('중분류를 열면 태그와 그 중분류에서 멈추는 방울이 보인다', () => {
    const view = buildBubbles({ ...none, family: 'fear', group: 'fear.worry' })
    expect(view.bubbles[0]).toMatchObject({
      label: '걱정되는',
      action: { type: 'choose', choice: { level: 'tag', id: 'worried' } },
    })
    expect(view.bubbles.at(-1)!.action).toEqual({
      type: 'choose',
      choice: { level: 'group', id: 'fear.worry' },
    })
  })

  test('고른 감정의 방울이 켜진다', () => {
    const view = buildBubbles({
      ...none,
      family: 'fear',
      group: 'fear.worry',
      pick: { level: 'tag', id: 'worried' },
    })
    expect(view.bubbles.filter((b) => b.on).map((b) => b.label)).toEqual(['걱정되는'])
  })

  test('검색하면 라벨에 그 글자가 든 태그만 보인다', () => {
    const view = buildBubbles({ ...none, query: '답 답' })
    expect(view.mode).toBe('search')
    expect(view.bubbles.map((b) => b.label)).toContain('답답한')
    expect(view.bubbles.every((b) => b.action.type === 'choose')).toBe(true)
  })

  test('맞는 태그가 없으면 원래 갈래를 보여준다', () => {
    const view = buildBubbles({ ...none, query: '코끼리' })
    expect(view.mode).toBe('miss')
    expect(view.bubbles).toHaveLength(10)
  })
})
