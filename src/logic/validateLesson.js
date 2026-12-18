import { compact, isBlank, isValidDate } from './patterns.js'
import { toMinutes } from './format.js'

const OPEN_MINUTES = 7 * 60
const CLOSE_MINUTES = 20 * 60

const dateError = (values, isNew, today) => {
  if (isBlank(values.date)) return 'Unesite datum vožnje.'
  if (!isValidDate(values.date)) return 'Datum nije ispravan.'
  return isNew && values.date < today ? 'Vožnja se ne može zakazati u prošlosti.' : null
}

const timeError = (values) => {
  if (isBlank(values.startTime)) return 'Unesite vrijeme početka.'
  const duration = Number(values.durationMinutes)
  const start = toMinutes(values.startTime)
  return start < OPEN_MINUTES || start + duration > CLOSE_MINUTES ? 'Vožnje se održavaju između 7 i 20 sati.' : null
}

// Preklapanje termina može provjeriti samo poslužitelj (zna sve ostale vožnje).
export const validateLesson = (values, { isNew, today }) =>
  compact([
    ['instructorId', isBlank(values.instructorId) ? 'Odaberite instruktora.' : null],
    ['date', dateError(values, isNew, today)],
    ['startTime', timeError(values)],
    ['durationMinutes', ['45', '90'].includes(String(values.durationMinutes)) ? null : 'Vožnja traje 45 ili 90 minuta.'],
    ['note', String(values.note ?? '').length > 300 ? 'Napomena može imati najviše 300 znakova.' : null],
  ])
