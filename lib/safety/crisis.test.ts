import { expect, test } from 'vitest'

import { hasCrisisSignal } from '@/lib/safety/crisis'

test('자해나 자살과 관련된 표현을 찾는다', () => {
  expect(hasCrisisSignal('그냥 다 끝내고 싶다는 생각이 든다')).toBe(true)
  expect(hasCrisisSignal('죽고 싶다')).toBe(true)
  expect(hasCrisisSignal('자해를 했다')).toBe(true)
  expect(hasCrisisSignal('그냥 사라지고  싶어')).toBe(true)
  expect(hasCrisisSignal('살기\n싫다')).toBe(true)
})

test('위험 표현이 없는 글에서는 찾지 않는다', () => {
  expect(hasCrisisSignal('내일 발표가 걱정된다. 빨리 끝났으면 좋겠다.')).toBe(false)
  expect(hasCrisisSignal('')).toBe(false)
})

test('띄어 쓰지 않은 표현도 찾는다', () => {
  expect(hasCrisisSignal('그냥 다 끝내고싶다')).toBe(true)
  expect(hasCrisisSignal('살기싫어')).toBe(true)
  expect(hasCrisisSignal('사라지고싶어')).toBe(true)
})
