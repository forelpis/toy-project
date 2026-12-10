'use client'

import { useEffect, useRef } from 'react'

import { SizeBubble } from '@/components/write/size-bubble'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'

type Props = {
  emotionLabel: string
  text: string
  intensity: number | null
  onTextChange: (text: string) => void
  onIntensityChange: (value: number) => void
  onBack: () => void
  onDone: () => void
}

export function WriteStep({ emotionLabel, text, intensity, onTextChange, onIntensityChange, onBack, onDone }: Props) {
  const textareaRef = useRef<HTMLTextAreaElement>(null)
  const hasText = text.trim().length > 0
  const canFinish = hasText && intensity !== null

  useEffect(() => {
    textareaRef.current?.focus()
  }, [])

  return (
    <div className="flex flex-col gap-5.5">
      <Button variant="link" className="h-auto self-start px-0 text-[13px] text-muted-foreground underline" onClick={onBack}>
        ‹ 감정 다시 고르기
      </Button>
      <div>
        <h1 className="text-[22px] leading-snug font-semibold tracking-tight">떠오르는 대로 적어 보세요</h1>
        <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
          아무도 읽지 않습니다. 이 글은 저장되지 않고, 다 적고 나면 곧 타서 사라집니다.
        </p>
      </div>
      {/* Not inside a <form>: the body must never be submitted anywhere. */}
      <Textarea
        ref={textareaRef}
        aria-label="고민"
        name="note"
        autoComplete="off"
        spellCheck={false}
        placeholder="정리되지 않아도 괜찮습니다."
        className="min-h-50 resize-y px-3.5 py-3 text-[15px] leading-[1.7] md:text-[15px]"
        value={text}
        onChange={(e) => onTextChange(e.target.value)}
      />
      <SizeBubble label={emotionLabel} value={intensity} onChange={onIntensityChange} />
      <div className="flex items-center justify-end gap-3">
        <span className="text-[13px] text-muted-foreground" aria-live="polite">
          {hasText && intensity === null ? '감정의 크기를 정하면 마칠 수 있습니다.' : ''}
        </span>
        <Button size="lg" disabled={!canFinish} onClick={onDone}>
          다 적었어요
        </Button>
      </div>
    </div>
  )
}
