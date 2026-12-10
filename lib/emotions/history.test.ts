import { expect, test } from 'vitest'

import { groupRecordsByDay, type EmotionRecordRow } from '@/lib/emotions/history'

const row = (written_at: string, over: Partial<EmotionRecordRow> = {}): EmotionRecordRow => ({
  emotion_level: 'tag',
  emotion_id: 'worried',
  intensity: 7,
  written_at,
  ...over,
})

test('한국 시각 날짜로 묶고, 날짜와 시각을 한국어로 적는다', () => {
  const days = groupRecordsByDay([
    row('2026-12-10T06:44:00Z'), // 12월 10일 오후 3:44
    row('2026-12-09T15:30:00Z'), // 12월 10일 오전 12:30 (UTC로는 9일)
    row('2026-12-09T03:05:00Z'), // 12월 9일 오후 12:05
  ])

  expect(days.map((d) => d.label)).toEqual(['12월 10일 목요일', '12월 9일 수요일'])
  expect(days[0].entries.map((e) => e.time)).toEqual(['오후 3:44', '오전 12:30'])
  expect(days[1].entries[0].time).toBe('오후 12:05')
})

test('태그는 라벨 그대로, 중분류와 대분류는 "정도"를 붙이고 크기와 말을 함께 준다', () => {
  const [day] = groupRecordsByDay([
    row('2026-12-10T06:44:00Z', { emotion_level: 'tag', emotion_id: 'worried', intensity: 8 }),
    row('2026-12-10T06:40:00Z', { emotion_level: 'group', emotion_id: 'fear.worry', intensity: 2 }),
    row('2026-12-10T06:30:00Z', { emotion_level: 'family', emotion_id: 'peace', intensity: 5 }),
  ])

  expect(day.entries.map((e) => [e.label, e.intensity, e.band])).toEqual([
    ['걱정되는', 8, '강한 편'],
    [expect.stringMatching(/ 정도$/), 2, '약한 편'],
    [expect.stringMatching(/ 정도$/), 5, '중간쯤'],
  ])
})

test('알 수 없는 id는 건너뛰지 않고 "기록된 감정"으로 보여준다', () => {
  const [day] = groupRecordsByDay([row('2026-12-10T06:44:00Z', { emotion_id: 'no-such-tag' })])
  expect(day.entries[0].label).toBe('기록된 감정')
})

test('기록이 없으면 빈 배열', () => {
  expect(groupRecordsByDay([])).toEqual([])
})
