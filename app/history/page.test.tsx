import { render, screen, within } from '@testing-library/react'
import { beforeEach, expect, test, vi } from 'vitest'

const getClaims = vi.fn()
const query = vi.fn()
const redirect = vi.fn(() => {
  throw new Error('NEXT_REDIRECT')
})

vi.mock('next/navigation', () => ({ redirect }))
vi.mock('@/lib/supabase/server', () => ({
  createClient: async () => ({
    auth: { getClaims },
    from: (table: string) => ({
      select: () => ({ order: () => ({ limit: () => query(table) }) }),
    }),
  }),
}))

const { default: HistoryPage } = await import('@/app/history/page')

beforeEach(() => {
  vi.clearAllMocks()
  getClaims.mockResolvedValue({ data: { claims: { sub: 'user-1' } } })
})

test('로그인하지 않았으면 로그인 화면으로 보낸다', async () => {
  getClaims.mockResolvedValue({ data: null })
  await expect(HistoryPage()).rejects.toThrow('NEXT_REDIRECT')
  expect(redirect).toHaveBeenCalledWith('/auth/login?next=/history')
})

test('본인 감정 기록을 날짜별로 감정, 크기, 시각과 함께 보여준다', async () => {
  query.mockResolvedValue({
    data: [
      { emotion_level: 'tag', emotion_id: 'worried', intensity: 8, written_at: '2026-12-10T06:44:00Z' },
      { emotion_level: 'tag', emotion_id: 'worried', intensity: 2, written_at: '2026-12-09T03:05:00Z' },
    ],
    error: null,
  })
  render(await HistoryPage())

  expect(query).toHaveBeenCalledWith('emotion_records')
  expect(screen.getByRole('heading', { level: 1, name: '감정 기록' })).toBeInTheDocument()
  const today = screen.getByRole('region', { name: '12월 10일 목요일' })
  expect(within(today).getByText('걱정되는')).toBeInTheDocument()
  expect(within(today).getByText(/크기 8 · 강한 편/)).toBeInTheDocument()
  expect(within(today).getByText('오후 3:44')).toBeInTheDocument()
  expect(screen.getByRole('region', { name: '12월 9일 수요일' })).toBeInTheDocument()
})

test('기록이 없으면 안내와 처음 화면으로 가는 링크를 보여준다', async () => {
  query.mockResolvedValue({ data: [], error: null })
  render(await HistoryPage())

  expect(screen.getByText('아직 남은 감정 기록이 없습니다.')).toBeInTheDocument()
  expect(screen.getByRole('link', { name: '감정 고르러 가기' })).toHaveAttribute('href', '/')
})
