// Turns the user's emotion records into a day-by-day list for the history screen.
// Days and times are in Korea time, since that is where the app is used.
import { intensityBand, type IntensityBand } from '@/lib/emotions/intensity'
import { getEmotionSelectionLabel, type EmotionLevel } from '@/lib/emotions/selection'

export type EmotionRecordRow = {
  emotion_level: string
  emotion_id: string
  intensity: number
  written_at: string
}

export type HistoryEntry = {
  key: string
  label: string
  intensity: number
  band: IntensityBand
  time: string
}

export type HistoryDay = {
  key: string
  label: string
  entries: HistoryEntry[]
}

const TIME_ZONE = 'Asia/Seoul'
const UNKNOWN_LABEL = '기록된 감정'

const dayKey = new Intl.DateTimeFormat('en-CA', { timeZone: TIME_ZONE, year: 'numeric', month: '2-digit', day: '2-digit' })
const dayLabel = new Intl.DateTimeFormat('ko-KR', { timeZone: TIME_ZONE, month: 'long', day: 'numeric', weekday: 'long' })
const timeLabel = new Intl.DateTimeFormat('ko-KR', { timeZone: TIME_ZONE, hour: 'numeric', minute: '2-digit' })

const labelOf = (level: string, id: string): string => {
  if (level !== 'tag' && level !== 'group' && level !== 'family') return UNKNOWN_LABEL
  const label = getEmotionSelectionLabel({ level: level as EmotionLevel, id })
  if (!label) return UNKNOWN_LABEL
  return level === 'tag' ? label : `${label} 정도`
}

// Expects rows newest first, as the page queries them; keeps that order within and across days.
export const groupRecordsByDay = (rows: readonly EmotionRecordRow[]): HistoryDay[] => {
  const days: HistoryDay[] = []
  rows.forEach((row, i) => {
    const at = new Date(row.written_at)
    const key = dayKey.format(at)
    let day = days.at(-1)
    if (day?.key !== key) {
      day = { key, label: dayLabel.format(at), entries: [] }
      days.push(day)
    }
    day.entries.push({
      key: `${row.written_at}-${i}`,
      label: labelOf(row.emotion_level, row.emotion_id),
      intensity: row.intensity,
      band: intensityBand(row.intensity),
      time: timeLabel.format(at),
    })
  })
  return days
}
