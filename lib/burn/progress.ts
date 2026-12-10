// How far the paper has burnt: 0 = untouched, 1 = gone.
// Untouched for the first 3 seconds, then slow at first and faster toward the end, gone at 3 minutes.
export const BURN_START_SECONDS = 3
export const BURN_LIFE_SECONDS = 180
// "지금 태우기" burns whatever is left within this time.
export const BURN_NOW_MS = 2600

const EASE_EXPONENT = 1.6

export const burnProgress = (elapsedSeconds: number): number => {
  if (elapsedSeconds <= BURN_START_SECONDS) return 0
  const t = (elapsedSeconds - BURN_START_SECONDS) / (BURN_LIFE_SECONDS - BURN_START_SECONDS)
  return Math.min(1, t ** EASE_EXPONENT)
}

export const burnHint = (elapsedSeconds: number, burningNow: boolean): string => {
  if (burningNow) return '태우는 중입니다.'
  if (elapsedSeconds < BURN_START_SECONDS) return '곧 모서리부터 천천히 타들어 갑니다.'
  const left = Math.max(0, BURN_LIFE_SECONDS - elapsedSeconds)
  if (left > 60) return `천천히 타들어 가는 중입니다. 약 ${Math.round(left / 60)}분 뒤 사라집니다.`
  return '곧 다 타서 사라집니다.'
}

// smoothstep, used for the quick "burn now" flare.
export const smoothstep = (k: number): number => {
  const x = Math.max(0, Math.min(1, k))
  return x * x * (3 - 2 * x)
}
