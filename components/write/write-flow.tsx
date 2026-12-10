'use client'

import { useEffect, useRef, useState } from 'react'

import { BurningPaper } from '@/components/write/burning-paper'
import { CrisisNotice } from '@/components/write/crisis-notice'
import { EmotionPicker } from '@/components/write/emotion-picker'
import { GoneStep } from '@/components/write/gone-step'
import { WriteSvgFilters } from '@/components/write/svg-filters'
import { WriteStep } from '@/components/write/write-step'
import type { PickerState } from '@/lib/emotions/picker'
import { getEmotionSelectionLabel, type EmotionSelection } from '@/lib/emotions/selection'
import { HOME_RESET_EVENT } from '@/lib/home-reset'
import { hasCrisisSignal } from '@/lib/safety/crisis'

type SaveResult = { ok: true } | { ok: false; reason: string }
export type SaveStatus = 'idle' | 'pending' | 'saved' | 'failed'

type Props = {
  // Saves the emotion record. Absent for "그냥 써보기": nothing is sent at all.
  save?: (selection: EmotionSelection) => Promise<SaveResult>
}

type Phase =
  | { name: 'feel' }
  | { name: 'write' }
  | { name: 'paper'; startedAt: number; writtenAt: Date }
  | { name: 'gone' }

const EMPTY_PICKER: PickerState = { family: null, group: null, query: '', pick: null }

const timeLabel = (d: Date) => {
  const h = d.getHours()
  return `${h < 12 ? '오전' : '오후'} ${h % 12 || 12}:${String(d.getMinutes()).padStart(2, '0')}`
}

// One loop of 구석: pick an emotion, write, set its size, watch the writing burn away.
// The body lives only in this component's memory (docs/decisions/record-body-storage.md).
export function WriteFlow({ save }: Props) {
  const guest = !save
  const [phase, setPhase] = useState<Phase>({ name: 'feel' })
  const [picker, setPicker] = useState<PickerState>(EMPTY_PICKER)
  const [text, setText] = useState('')
  const [intensity, setIntensity] = useState<number | null>(null)
  const [crisis, setCrisis] = useState(false)
  const [saveStatus, setSaveStatus] = useState<SaveStatus>('idle')
  const finishing = useRef(false)
  // Each finished writing gets a round number; a late save result from an earlier round is ignored.
  const round = useRef(0)

  const reset = () => {
    finishing.current = false
    round.current += 1
    setPhase({ name: 'feel' })
    setPicker(EMPTY_PICKER)
    setText('')
    setIntensity(null)
    setCrisis(false)
    setSaveStatus('idle')
  }

  // Coming back through the browser's back/forward cache would restore this page from memory,
  // body included. Start over instead.
  useEffect(() => {
    const onPageShow = (e: PageTransitionEvent) => {
      if (e.persisted) reset()
    }
    window.addEventListener('pageshow', onPageShow)
    window.addEventListener(HOME_RESET_EVENT, reset)
    return () => {
      window.removeEventListener('pageshow', onPageShow)
      window.removeEventListener(HOME_RESET_EVENT, reset)
    }
  }, [])

  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [phase.name])

  const pick = picker.pick
  const emotionLabel = pick ? (getEmotionSelectionLabel(pick) ?? '') : ''

  const finishWriting = () => {
    if (!pick || intensity === null || finishing.current) return
    finishing.current = true
    const size = Math.round(intensity)
    setIntensity(size)
    setCrisis(hasCrisisSignal(text))
    setPhase({ name: 'paper', startedAt: performance.now(), writtenAt: new Date() })
    if (save) {
      const thisRound = round.current
      const settle = (status: SaveStatus) => {
        if (round.current === thisRound) setSaveStatus(status)
      }
      setSaveStatus('pending')
      save({ level: pick.level, id: pick.id, intensity: size })
        .then((result) => settle(result.ok ? 'saved' : 'failed'))
        .catch(() => settle('failed'))
    }
  }

  const burnt = () => {
    setText('')
    setPhase({ name: 'gone' })
  }

  return (
    <>
      <WriteSvgFilters />
      {phase.name === 'feel' && (
        <EmotionPicker state={picker} onChange={setPicker} onNext={() => setPhase({ name: 'write' })} />
      )}
      {phase.name === 'write' && (
        <WriteStep
          emotionLabel={emotionLabel}
          text={text}
          intensity={intensity}
          onTextChange={setText}
          onIntensityChange={setIntensity}
          onBack={() => setPhase({ name: 'feel' })}
          onDone={finishWriting}
        />
      )}
      {phase.name === 'paper' && (
        <div className="flex flex-col gap-5">
          {crisis && <CrisisNotice />}
          <BurningPaper
            text={text}
            meta={`${emotionLabel} · ${timeLabel(phase.writtenAt)}`}
            startedAt={phase.startedAt}
            onGone={burnt}
          />
        </div>
      )}
      {phase.name === 'gone' && (
        <div className="flex flex-col gap-5">
          {crisis && <CrisisNotice />}
          <GoneStep
            emotionLabel={emotionLabel}
            intensity={intensity ?? 1}
            guest={guest}
            saveStatus={saveStatus}
            onAgain={reset}
          />
        </div>
      )}
    </>
  )
}
