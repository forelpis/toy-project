import { fireEvent, render, screen } from '@testing-library/react'
import { expect, test, vi } from 'vitest'

import { HomeLink } from '@/components/home-link'
import { HOME_RESET_EVENT } from '@/lib/home-reset'

test('구석 로고는 홈으로 가는 링크이고, 누르면 처음 화면으로 되돌리라는 신호를 보낸다', () => {
  const onReset = vi.fn()
  window.addEventListener(HOME_RESET_EVENT, onReset)
  render(<HomeLink />)

  const link = screen.getByRole('link', { name: '구석' })
  expect(link).toHaveAttribute('href', '/')
  fireEvent.click(link)
  expect(onReset).toHaveBeenCalledTimes(1)
  window.removeEventListener(HOME_RESET_EVENT, onReset)
})
