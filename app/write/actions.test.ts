import { beforeEach, describe, expect, test, vi } from 'vitest'

const getClaims = vi.fn()
const insert = vi.fn()
const from = vi.fn(() => ({ insert }))

vi.mock('@/lib/supabase/server', () => ({
  createClient: async () => ({ auth: { getClaims }, from }),
}))

const { saveEmotionRecord } = await import('@/app/write/actions')

beforeEach(() => {
  vi.clearAllMocks()
  getClaims.mockResolvedValue({ data: { claims: { sub: 'user-1' } } })
  insert.mockResolvedValue({ error: null })
})

describe('saveEmotionRecord', () => {
  test('로그인한 사용자의 감정 기록을 감정 값만 담아 저장한다', async () => {
    const result = await saveEmotionRecord({ level: 'group', id: 'fear.worry', intensity: 7 })

    expect(result).toEqual({ ok: true })
    expect(from).toHaveBeenCalledWith('emotion_records')
    // user_id and written_at come from database defaults, never from the client.
    expect(insert).toHaveBeenCalledWith({
      emotion_level: 'group',
      emotion_id: 'fear.worry',
      intensity: 7,
    })
  })

  test('본문 같은 여분 필드는 저장 요청에 들어가지 않는다', async () => {
    await saveEmotionRecord({ level: 'tag', id: 'worried', intensity: 2, body: '비밀' } as never)

    expect(JSON.stringify(insert.mock.calls)).not.toContain('비밀')
  })

  test('로그인하지 않았으면 저장하지 않는다', async () => {
    getClaims.mockResolvedValue({ data: null })

    expect(await saveEmotionRecord({ level: 'tag', id: 'worried', intensity: 2 })).toEqual({
      ok: false,
      reason: 'unauthenticated',
    })
    expect(insert).not.toHaveBeenCalled()
  })

  test('잘못된 감정 값은 저장하지 않는다', async () => {
    expect(await saveEmotionRecord({ level: 'tag', id: 'worried', intensity: 0 })).toEqual({
      ok: false,
      reason: 'invalid',
    })
    expect(insert).not.toHaveBeenCalled()
  })

  test('DB 오류는 실패로 알린다', async () => {
    insert.mockResolvedValue({ error: { message: 'boom' } })

    expect(await saveEmotionRecord({ level: 'tag', id: 'worried', intensity: 2 })).toEqual({
      ok: false,
      reason: 'failed',
    })
  })
})
