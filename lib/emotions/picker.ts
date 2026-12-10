// Which bubbles the emotion screen shows: families, then a family's groups, then a group's tags,
// or search hits. Groups and tags come with a "stop here" bubble that picks the level above.
import type { EmotionChoice } from '@/lib/emotions/selection'
import { EMOTION_FAMILIES, EMOTION_TAGS, searchEmotionTags } from '@/lib/emotions/taxonomy'

export type BubbleAction =
  | { type: 'open-family'; id: string }
  | { type: 'open-group'; id: string }
  | { type: 'choose'; choice: EmotionChoice }

export type EmotionBubble = {
  key: string
  label: string
  stop?: boolean
  on: boolean
  action: BubbleAction
}

export type PickerState = {
  family: string | null
  group: string | null
  query: string
  pick: EmotionChoice | null
}

export type BubbleView = {
  mode: 'tree' | 'search' | 'miss'
  bubbles: EmotionBubble[]
}

const MAX_SEARCH_HITS = 14

export const findFamily = (id: string | null) => EMOTION_FAMILIES.find((f) => f.id === id)
export const findGroup = (familyId: string | null, groupId: string | null) =>
  findFamily(familyId)?.groups.find((g) => g.id === groupId)

const isPicked = (pick: EmotionChoice | null, choice: EmotionChoice) =>
  pick?.level === choice.level && pick.id === choice.id

const chooseBubble = (
  key: string,
  label: string,
  choice: EmotionChoice,
  pick: EmotionChoice | null,
  stop = false,
): EmotionBubble => ({
  key,
  label,
  ...(stop && { stop: true }),
  on: isPicked(pick, choice),
  action: { type: 'choose', choice },
})

const treeBubbles = ({ family, group, pick }: PickerState): EmotionBubble[] => {
  const fam = findFamily(family)
  if (!fam) {
    return EMOTION_FAMILIES.map((f) => ({
      key: f.id,
      label: f.label,
      on: isPicked(pick, { level: 'family', id: f.id }),
      action: { type: 'open-family', id: f.id },
    }))
  }

  const grp = findGroup(family, group)
  if (!grp) {
    return [
      ...fam.groups.map<EmotionBubble>((g) => ({
        key: g.id,
        label: g.label,
        on: isPicked(pick, { level: 'group', id: g.id }),
        action: { type: 'open-group', id: g.id },
      })),
      chooseBubble(`stop:${fam.id}`, `‘${fam.label}’`, { level: 'family', id: fam.id }, pick, true),
    ]
  }

  return [
    ...grp.tags.map((id) => chooseBubble(id, EMOTION_TAGS[id].label, { level: 'tag', id }, pick)),
    chooseBubble(`stop:${grp.id}`, `‘${grp.label}’`, { level: 'group', id: grp.id }, pick, true),
  ]
}

export const buildBubbles = (state: PickerState): BubbleView => {
  if (state.query.replace(/\s+/g, '')) {
    const hits = searchEmotionTags(state.query).slice(0, MAX_SEARCH_HITS)
    if (hits.length) {
      return {
        mode: 'search',
        bubbles: hits.map((tag) =>
          chooseBubble(tag.id, tag.label, { level: 'tag', id: tag.id }, state.pick),
        ),
      }
    }
    return { mode: 'miss', bubbles: treeBubbles(state) }
  }
  return { mode: 'tree', bubbles: treeBubbles(state) }
}
