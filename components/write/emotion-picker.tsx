'use client'

import { Fragment } from 'react'

import { BubbleField } from '@/components/write/bubble-field'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { buildBubbles, findFamily, findGroup, type BubbleAction, type PickerState } from '@/lib/emotions/picker'
import { getEmotionSelectionLabel } from '@/lib/emotions/selection'

type Props = {
  state: PickerState
  onChange: (next: PickerState) => void
  onNext: () => void
}

export function EmotionPicker({ state, onChange, onNext }: Props) {
  const view = buildBubbles(state)
  const family = findFamily(state.family)
  const group = findGroup(state.family, state.group)

  const handleAction = (action: BubbleAction) => {
    if (action.type === 'open-family') onChange({ ...state, family: action.id, group: null })
    else if (action.type === 'open-group') onChange({ ...state, group: action.id })
    else onChange({ ...state, pick: action.choice })
  }

  const crumbs = [
    { label: '전체', go: family ? () => onChange({ ...state, family: null, group: null }) : undefined },
    ...(family
      ? [{ label: family.label, go: group ? () => onChange({ ...state, group: null }) : undefined }]
      : []),
    ...(group ? [{ label: group.label, go: undefined }] : []),
  ]

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-[22px] leading-snug font-semibold tracking-tight">지금 어떤 마음인가요?</h1>
        <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
          가장 가까운 방울을 골라 주세요. 딱 맞는 말이 없으면 큰 갈래에서 멈춰도 괜찮습니다.
        </p>
      </div>

      <div className="flex flex-col">
        <nav aria-label="감정 갈래" className="mb-2.5 text-[13px] text-muted-foreground">
          {view.mode === 'search' ? (
            '찾은 감정'
          ) : (
            <>
              {view.mode === 'miss' && (
                <p className="mb-1" role="status">
                  ‘{state.query}’에 맞는 감정이 없습니다. 아래 갈래에서 골라 보세요.
                </p>
              )}
              {crumbs.map((c, i) => (
                <Fragment key={c.label}>
                  {i > 0 && ' › '}
                  {c.go ? (
                    <button type="button" onClick={c.go} className="underline underline-offset-3 hover:text-foreground">
                      {c.label}
                    </button>
                  ) : (
                    <b className="font-semibold text-foreground" aria-current="location">
                      {c.label}
                    </b>
                  )}
                </Fragment>
              ))}
            </>
          )}
        </nav>

        <BubbleField bubbles={view.bubbles} onAction={handleAction} />

        <Input
          aria-label="감정 찾기"
          className="mt-3"
          placeholder="찾는 감정이 없으면 직접 찾아보세요 (예: 답답한)"
          value={state.query}
          onChange={(e) => onChange({ ...state, query: e.target.value })}
        />
        <p className="mt-3 text-[13px] text-muted-foreground" aria-live="polite">
          {state.pick ? (
            <>
              고른 감정 <b className="text-foreground">{getEmotionSelectionLabel(state.pick)}</b>
            </>
          ) : (
            '아직 고르지 않았습니다.'
          )}
        </p>
      </div>

      <div className="flex justify-end">
        <Button size="lg" disabled={!state.pick} onClick={onNext}>
          다음
        </Button>
      </div>
    </div>
  )
}
