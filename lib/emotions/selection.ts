// What the user picked on the emotion screen, at whichever level they stopped (tag, group or family),
// plus the emotion's size. This is all an emotion record holds (docs/decisions/record-body-storage.md).
import { EMOTION_FAMILIES, EMOTION_TAGS, isEmotionTagId } from '@/lib/emotions/taxonomy'

export type EmotionLevel = 'tag' | 'group' | 'family'

export type EmotionChoice = {
  level: EmotionLevel
  id: string
}

export type EmotionSelection = EmotionChoice & {
  intensity: number
}

export const MIN_INTENSITY = 1
export const MAX_INTENSITY = 10

const groupLabels = new Map(
  EMOTION_FAMILIES.flatMap((family) => family.groups.map((group) => [group.id, group.label] as const)),
)
const familyLabels = new Map(EMOTION_FAMILIES.map((family) => [family.id, family.label] as const))

export const getEmotionSelectionLabel = ({ level, id }: EmotionChoice): string | undefined => {
  if (level === 'tag') return isEmotionTagId(id) ? EMOTION_TAGS[id].label : undefined
  if (level === 'group') return groupLabels.get(id)
  return familyLabels.get(id)
}

const isEmotionLevel = (value: unknown): value is EmotionLevel =>
  value === 'tag' || value === 'group' || value === 'family'

export const isValidIntensity = (value: unknown): value is number =>
  typeof value === 'number' &&
  Number.isInteger(value) &&
  value >= MIN_INTENSITY &&
  value <= MAX_INTENSITY

// Returns only the emotion fields, so nothing else (like the body) can ride along into storage.
export const parseEmotionSelection = (input: unknown): EmotionSelection | null => {
  if (typeof input !== 'object' || input === null) return null
  const { level, id, intensity } = input as Record<string, unknown>
  if (!isEmotionLevel(level) || typeof id !== 'string' || !isValidIntensity(intensity)) return null
  if (getEmotionSelectionLabel({ level, id }) === undefined) return null
  return { level, id, intensity }
}
