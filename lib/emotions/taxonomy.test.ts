import { describe, expect, it } from 'vitest'

import {
  EMOTION_FAMILIES,
  EMOTION_TAGS,
  type EmotionTagId,
  getEmotionTagPaths,
  isEmotionTagId,
  searchEmotionTags,
} from '@/lib/emotions/taxonomy'

const tagIds = Object.keys(EMOTION_TAGS) as EmotionTagId[]
const groups = EMOTION_FAMILIES.flatMap((family) => family.groups.map((group) => ({ family, group })))

describe('감정 태그 체계의 무결성', () => {
  it('대분류와 중분류 id가 겹치지 않고, 중분류 id는 대분류 id로 시작한다', () => {
    const familyIds = EMOTION_FAMILIES.map((family) => family.id)
    const groupIds = groups.map(({ group }) => group.id)

    expect(new Set(familyIds).size).toBe(familyIds.length)
    expect(new Set(groupIds).size).toBe(groupIds.length)
    for (const { family, group } of groups) {
      expect(group.id.startsWith(`${family.id}.`)).toBe(true)
    }
  })

  it('모든 태그는 최소 한 개의 중분류에 속한다', () => {
    const orphans = tagIds.filter((id) => getEmotionTagPaths(id).length === 0)
    expect(orphans).toEqual([])
  })

  it('한 중분류 안에 같은 태그가 두 번 들어가지 않는다', () => {
    for (const { group } of groups) {
      expect(new Set(group.tags).size, group.id).toBe(group.tags.length)
    }
  })

  it('서로 다른 태그가 같은 라벨을 쓰지 않는다', () => {
    const labels = tagIds.map((id) => EMOTION_TAGS[id].label.replace(/\s+/g, ''))
    const duplicates = labels.filter((label, index) => labels.indexOf(label) !== index)
    expect(duplicates).toEqual([])
  })

  it('id는 소문자 snake_case만 쓴다', () => {
    for (const id of tagIds) expect(id).toMatch(/^[a-z][a-z_]*$/)
    for (const { group } of groups) expect(group.id).toMatch(/^[a-z_]+\.[a-z_]+$/)
  })
})

describe('감정 태그 조회', () => {
  it('저장된 값이 유효한 태그 id인지 판별한다', () => {
    expect(isEmotionTagId('worried')).toBe(true)
    expect(isEmotionTagId('not_a_tag')).toBe(false)
    expect(isEmotionTagId('toString')).toBe(false)
    expect(isEmotionTagId(42)).toBe(false)
  })

  it('여러 중분류에 속한 태그는 모든 경로를 돌려준다', () => {
    const paths = getEmotionTagPaths('stifled').map(({ group }) => group.id)
    expect(paths).toEqual(['anger.injustice', 'anger.frustration'])
  })

  it('띄어쓰기와 관계없이 라벨로 검색한다', () => {
    const ids = searchEmotionTags('짜증나').map((tag) => tag.id)
    expect(ids).toContain('irritated')
    expect(searchEmotionTags('  ')).toEqual([])
  })
})
