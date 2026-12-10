import { act, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest'

import { WriteFlow } from '@/components/write/write-flow'
import { HOME_RESET_EVENT } from '@/lib/home-reset'

beforeEach(() => {
  vi.stubGlobal('matchMedia', (query: string) => ({
    matches: false,
    media: query,
    addEventListener: () => {},
    removeEventListener: () => {},
  }))
  window.scrollTo = () => {}
})

afterEach(() => {
  vi.useRealTimers()
  vi.unstubAllGlobals()
})

// Fake the clock and timers but keep requestAnimationFrame real, so minutes of burning
// do not turn into thousands of animation frames.
const useFakeClock = () =>
  vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval', 'performance', 'Date'] })

const bubble = (name: string) => screen.getByRole('button', { name })

function pickWorried() {
  fireEvent.click(bubble('두려움·불안'))
  fireEvent.click(bubble('걱정'))
  fireEvent.click(bubble('걱정되는'))
}

function goToWriting() {
  pickWorried()
  fireEvent.click(screen.getByRole('button', { name: '다음' }))
}

function setSize(steps: number) {
  const slider = screen.getByRole('slider')
  for (let i = 0; i < steps; i++) fireEvent.keyDown(slider, { key: 'ArrowUp' })
}

describe('감정 고르기', () => {
  test('대분류 → 중분류 → 태그로 고르고, 고르기 전에는 다음을 누를 수 없다', () => {
    render(<WriteFlow />)
    const next = screen.getByRole('button', { name: '다음' })
    expect(next).toBeDisabled()

    pickWorried()
    expect(bubble('걱정되는')).toHaveAttribute('aria-pressed', 'true')
    expect(next).toBeEnabled()
  })

  test('경로의 앞 단계를 누르면 그 단계로 돌아간다', () => {
    render(<WriteFlow />)
    fireEvent.click(bubble('두려움·불안'))
    fireEvent.click(bubble('걱정'))
    fireEvent.click(screen.getByRole('button', { name: '전체' }))
    expect(bubble('두려움·불안')).toBeInTheDocument()
  })

  test('‘정도로 할게요’를 고르면 그 단계가 선택된다', () => {
    render(<WriteFlow />)
    fireEvent.click(bubble('두려움·불안'))
    fireEvent.click(bubble('‘두려움·불안’ 정도로 할게요'))
    expect(screen.getByText('고른 감정').parentElement).toHaveTextContent('고른 감정 두려움·불안')
  })

  test('검색으로 태그를 찾고, 없으면 그렇다고 알린다', () => {
    render(<WriteFlow />)
    const search = screen.getByRole('textbox', { name: '감정 찾기' })
    fireEvent.change(search, { target: { value: '답답' } })
    expect(bubble('답답한')).toBeInTheDocument()

    fireEvent.change(search, { target: { value: '코끼리' } })
    expect(screen.getByRole('status')).toHaveTextContent('‘코끼리’에 맞는 감정이 없습니다')
    expect(bubble('두려움·불안')).toBeInTheDocument()
  })
})

describe('적기와 감정의 크기', () => {
  test('작성칸이 감정 방울보다 위에 있다', () => {
    render(<WriteFlow />)
    goToWriting()
    const textarea = screen.getByRole('textbox', { name: '고민' })
    const slider = screen.getByRole('slider')
    expect(textarea.compareDocumentPosition(slider) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
  })

  test('글과 크기가 모두 있어야 마칠 수 있고, 크기만 없으면 안내한다', () => {
    render(<WriteFlow />)
    goToWriting()
    const done = screen.getByRole('button', { name: '다 적었어요' })
    expect(done).toBeDisabled()

    fireEvent.change(screen.getByRole('textbox', { name: '고민' }), { target: { value: '내일이 걱정된다' } })
    expect(done).toBeDisabled()
    expect(screen.getByText('감정의 크기를 정하면 마칠 수 있습니다.')).toBeInTheDocument()

    setSize(1)
    expect(done).toBeEnabled()
  })

  test('화살표 키로 한 칸씩 바뀌고 1–10을 벗어나지 않는다', () => {
    render(<WriteFlow />)
    goToWriting()
    const slider = screen.getByRole('slider')
    setSize(1)
    expect(slider).toHaveAttribute('aria-valuenow', '1')
    setSize(14)
    expect(slider).toHaveAttribute('aria-valuenow', '10')
    fireEvent.keyDown(slider, { key: 'ArrowDown' })
    expect(slider).toHaveAttribute('aria-valuetext', '9 강한 편')
  })

  test('감정을 다시 골라도 쓰던 글은 남는다', () => {
    render(<WriteFlow />)
    goToWriting()
    fireEvent.change(screen.getByRole('textbox', { name: '고민' }), { target: { value: '남아 있어야 하는 글' } })
    fireEvent.click(screen.getByRole('button', { name: '‹ 감정 다시 고르기' }))
    fireEvent.click(screen.getByRole('button', { name: '다음' }))
    expect(screen.getByRole('textbox', { name: '고민' })).toHaveValue('남아 있어야 하는 글')
  })
})

describe('떠나보내기', () => {
  async function finish(save?: Parameters<typeof WriteFlow>[0]['save'], text = '내일이 걱정된다') {
    render(<WriteFlow save={save} />)
    goToWriting()
    fireEvent.change(screen.getByRole('textbox', { name: '고민' }), { target: { value: text } })
    setSize(7)
    fireEvent.click(screen.getByRole('button', { name: '다 적었어요' }))
  }

  test('다 적었어요를 누르면 감정 값만 한 번 저장하고, 지금 태우기로 한 건 더 생기지 않는다', async () => {
    useFakeClock()
    const save = vi.fn().mockResolvedValue({ ok: true })
    await finish(save, '아무도 보면 안 되는 글')

    expect(save).toHaveBeenCalledTimes(1)
    expect(save).toHaveBeenCalledWith({ level: 'tag', id: 'worried', intensity: 7 })
    expect(JSON.stringify(save.mock.calls)).not.toContain('아무도')

    fireEvent.click(screen.getByRole('button', { name: '지금 태우기' }))
    await act(async () => {
      await vi.advanceTimersByTimeAsync(3000)
    })
    expect(screen.getByRole('heading', { name: '다 타서 사라졌습니다' })).toBeInTheDocument()
    expect(screen.getByText(/이 감정만 기록해 둘게요/)).toHaveTextContent('‘걱정되는’, 이 감정만 기록해 둘게요.')
    expect(screen.getByRole('link', { name: '감정 기록 보기' })).toHaveAttribute('href', '/history')
    expect(save).toHaveBeenCalledTimes(1)
  })

  test('3초 동안은 그대로이고, 3분이 되면 다 타서 사라진다', async () => {
    useFakeClock()
    await finish(vi.fn().mockResolvedValue({ ok: true }))
    const paper = screen.getByRole('article', { name: '타고 있는 글' })

    await act(async () => {
      await vi.advanceTimersByTimeAsync(2500)
    })
    expect(paper.style.maskImage).toBe('none')
    expect(screen.getByText('곧 모서리부터 천천히 타들어 갑니다.')).toBeInTheDocument()

    await act(async () => {
      await vi.advanceTimersByTimeAsync(60_000)
    })
    expect(paper.style.maskImage).toContain('radial-gradient')
    expect(screen.getByText('내일이 걱정된다')).toBeInTheDocument()

    await act(async () => {
      await vi.advanceTimersByTimeAsync(120_000)
    })
    expect(screen.queryByText('내일이 걱정된다')).not.toBeInTheDocument()
    expect(screen.getByRole('heading', { name: '다 타서 사라졌습니다' })).toBeInTheDocument()
  })

  test('다시 적기를 누르면 아무것도 고르지 않은 처음으로 돌아간다', async () => {
    useFakeClock()
    await finish(vi.fn().mockResolvedValue({ ok: true }))
    fireEvent.click(screen.getByRole('button', { name: '지금 태우기' }))
    await act(async () => {
      await vi.advanceTimersByTimeAsync(3000)
    })
    fireEvent.click(screen.getByRole('button', { name: '다시 적기' }))
    expect(screen.getByRole('button', { name: '다음' })).toBeDisabled()
    expect(screen.getByText('아직 고르지 않았습니다.')).toBeInTheDocument()
  })

  test('위기 표현이 있으면 상담전화 안내가 뜨고 글이 사라진 뒤에도 남는다', async () => {
    useFakeClock()
    await finish(vi.fn().mockResolvedValue({ ok: true }), '그냥 다 끝내고 싶다')
    expect(screen.getByText('혼자 견디지 않아도 괜찮습니다')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: '109' })).toHaveAttribute('href', 'tel:109')

    fireEvent.click(screen.getByRole('button', { name: '지금 태우기' }))
    await act(async () => {
      await vi.advanceTimersByTimeAsync(3000)
    })
    expect(screen.getByText('혼자 견디지 않아도 괜찮습니다')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: '1577-0199' })).toHaveAttribute('href', 'tel:15770199')
  })

  test('위험 표현이 없으면 안내가 뜨지 않는다', async () => {
    useFakeClock()
    await finish(vi.fn().mockResolvedValue({ ok: true }))
    expect(screen.queryByText('혼자 견디지 않아도 괜찮습니다')).not.toBeInTheDocument()
  })

  test('저장에 실패하면 끝 화면에서 기록을 남기지 못했다고 알린다', async () => {
    useFakeClock()
    await finish(vi.fn().mockResolvedValue({ ok: false, reason: 'failed' }))
    fireEvent.click(screen.getByRole('button', { name: '지금 태우기' }))
    await act(async () => {
      await vi.advanceTimersByTimeAsync(3000)
    })
    expect(screen.getByText('감정 기록을 남기지 못했습니다. 적은 글은 그대로 사라졌습니다.')).toBeInTheDocument()
  })
})

describe('홈으로 돌아가기', () => {
  test('로고를 누르면 쓰던 중이어도 아무것도 고르지 않은 처음 화면으로 돌아간다', () => {
    render(<WriteFlow />)
    goToWriting()
    fireEvent.change(screen.getByRole('textbox', { name: '고민' }), { target: { value: '남으면 안 되는 글' } })

    act(() => {
      window.dispatchEvent(new Event(HOME_RESET_EVENT))
    })
    expect(screen.getByRole('heading', { name: '지금 어떤 마음인가요?' })).toBeInTheDocument()
    expect(screen.getByText('아직 고르지 않았습니다.')).toBeInTheDocument()
    expect(document.body.innerHTML).not.toContain('남으면 안 되는 글')
  })
})

describe('저장 결과', () => {
  const burnAndWait = async () => {
    fireEvent.click(screen.getByRole('button', { name: '지금 태우기' }))
    await act(async () => {
      await vi.advanceTimersByTimeAsync(3000)
    })
  }
  const writeOnce = (text: string) => {
    goToWriting()
    fireEvent.change(screen.getByRole('textbox', { name: '고민' }), { target: { value: text } })
    setSize(4)
    fireEvent.click(screen.getByRole('button', { name: '다 적었어요' }))
  }

  test('저장이 끝나기 전에는 기록해 두었다고 말하지 않는다', async () => {
    useFakeClock()
    let resolve!: (r: { ok: true }) => void
    const save = vi.fn(() => new Promise<{ ok: true }>((r) => (resolve = r)))
    render(<WriteFlow save={save} />)
    writeOnce('첫 글')
    await burnAndWait()
    expect(screen.queryByText(/이 감정만 기록해 둘게요/)).not.toBeInTheDocument()
    expect(screen.queryByRole('link', { name: '감정 기록 보기' })).not.toBeInTheDocument()

    await act(async () => resolve({ ok: true }))
    expect(screen.getByText(/이 감정만 기록해 둘게요/)).toBeInTheDocument()
  })

  test('지난 글의 늦은 저장 결과가 다음 글에 섞이지 않는다', async () => {
    useFakeClock()
    let rejectFirst!: (e: Error) => void
    const save = vi
      .fn()
      .mockImplementationOnce(() => new Promise((_, reject) => (rejectFirst = reject)))
      .mockResolvedValue({ ok: true })
    render(<WriteFlow save={save} />)
    writeOnce('첫 글')
    await burnAndWait()
    fireEvent.click(screen.getByRole('button', { name: '다시 적기' }))

    writeOnce('둘째 글')
    await act(async () => rejectFirst(new Error('late')))
    await burnAndWait()
    expect(screen.getByText(/이 감정만 기록해 둘게요/)).toBeInTheDocument()
    expect(screen.queryByText(/감정 기록을 남기지 못했습니다/)).not.toBeInTheDocument()
  })
})

describe('그냥 써보기', () => {
  test('저장 없이 같은 흐름을 거치고, 끝에 기록이 남지 않는다고 알린다', async () => {
    useFakeClock()
    render(<WriteFlow />)
    goToWriting()
    fireEvent.change(screen.getByRole('textbox', { name: '고민' }), { target: { value: '한 번 써 본다' } })
    setSize(3)
    fireEvent.click(screen.getByRole('button', { name: '다 적었어요' }))
    fireEvent.click(screen.getByRole('button', { name: '지금 태우기' }))
    await act(async () => {
      await vi.advanceTimersByTimeAsync(3000)
    })

    expect(screen.getByText(/로그인하지 않고 한 번 써 본 것이라/)).toHaveTextContent(
      '로그인하지 않고 한 번 써 본 것이라, 기록이 전혀 남지 않습니다.적은 글도, 고른 감정 ‘걱정되는’도 어디에도 저장되지 않았습니다.',
    )
    expect(screen.queryByText(/이 감정만 기록해 둘게요/)).not.toBeInTheDocument()
    expect(screen.getByRole('link', { name: '로그인하고 감정 남기기' })).toHaveAttribute('href', '/auth/login')
    expect(screen.getByRole('link', { name: '처음으로' })).toHaveAttribute('href', '/')
  })
})
