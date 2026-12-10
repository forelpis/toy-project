// Runs only in the browser. Neither the text nor the result is ever sent anywhere
// (docs/decisions/record-body-storage.md). A short keyword list: it misses indirect phrasing
// and may show the notice on a harmless sentence; the notice is quiet, so a false hit costs little.
// Compared with all whitespace removed, so "끝내고 싶" also catches "끝내고싶".
const CRISIS_PHRASES = [
  '죽고 싶',
  '죽고싶',
  '자살',
  '자해',
  '끝내고 싶',
  '사라지고 싶',
  '없어지고 싶',
  '살기 싫',
  '죽어 버리',
  '죽어버리',
]

const squash = (s: string) => s.replace(/\s+/g, '')
const SQUASHED_PHRASES = [...new Set(CRISIS_PHRASES.map(squash))]

export const hasCrisisSignal = (text: string): boolean => {
  const normalized = squash(text)
  return SQUASHED_PHRASES.some((phrase) => normalized.includes(phrase))
}
