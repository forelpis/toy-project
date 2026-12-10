import { render, screen } from '@testing-library/react'
import { beforeEach, expect, test, vi } from 'vitest'

const getClaims = vi.fn()

vi.mock('@/lib/supabase/server', () => ({
  createClient: async () => ({ auth: { getClaims } }),
}))
vi.mock('@/app/write/actions', () => ({ saveEmotionRecord: vi.fn() }))
// LoginForm needs the app router; only the link below it matters here.
vi.mock('@/components/login-form', () => ({ LoginForm: () => null }))

const { default: Home } = await import('@/app/page')
const { default: LoginPage } = await import('@/app/auth/login/page')
const { SiteFooter } = await import('@/components/site-footer')

beforeEach(() => {
  vi.stubGlobal('matchMedia', () => ({ matches: false, addEventListener() {}, removeEventListener() {} }))
})

test('로그인하지 않았으면 소개와 두 시작 버튼이 보이고 감정 고르기는 보이지 않는다', async () => {
  getClaims.mockResolvedValue({ data: null })
  render(await Home())

  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('머릿속에 맴도는 걸 꺼내 두고,태워서 보내는 곳')
  expect(screen.getByRole('link', { name: '로그인하고 시작하기' })).toHaveAttribute('href', '/auth/login')
  expect(screen.getByRole('link', { name: '그냥 써볼까' })).toHaveAttribute('href', '/try')
  expect(screen.queryByText('지금 어떤 마음인가요?')).not.toBeInTheDocument()
})

test('소개 화면 제목 위에 장식용 그림(그을린 종이와 스탠드)이 있다', async () => {
  getClaims.mockResolvedValue({ data: null })
  render(await Home())

  const art = screen.getByTestId('intro-illustration')
  expect(art).toHaveAttribute('aria-hidden', 'true')
  const heading = screen.getByRole('heading', { level: 1 })
  expect(art.compareDocumentPosition(heading) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
})

test('로그인했으면 바로 감정 고르기가 보인다', async () => {
  getClaims.mockResolvedValue({ data: { claims: { sub: 'user-1' } } })
  render(await Home())

  expect(screen.getByRole('heading', { name: '지금 어떤 마음인가요?' })).toBeInTheDocument()
})

test('로그인 화면에도 그냥 써볼까가 있다', () => {
  render(<LoginPage />)
  expect(screen.getByRole('link', { name: '그냥 써볼까' })).toHaveAttribute('href', '/try')
})

test('비의료 고지와 두 상담전화 번호를 보여준다', () => {
  render(<SiteFooter />)
  expect(screen.getByText(/구석은 의료나 치료 서비스가 아닙니다/)).toBeInTheDocument()
  expect(screen.getByRole('link', { name: '109' })).toHaveAttribute('href', 'tel:109')
  expect(screen.getByRole('link', { name: '1577-0199' })).toHaveAttribute('href', 'tel:15770199')
})
