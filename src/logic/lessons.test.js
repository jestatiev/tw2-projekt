import { test } from 'node:test'
import assert from 'node:assert/strict'
import { allowedStatuses, sortLessonRows, summarizeLessons, toLessonRows } from './lessons.js'
import { validateLesson } from './validateLesson.js'
import { toLessonPayload } from './lessonForm.js'

const lessons = [
  { id: 1, candidateId: 5, instructorId: 2, date: '2026-09-02', startTime: '10:00', durationMinutes: 90, status: 'completed', note: null },
  { id: 2, candidateId: 5, instructorId: 2, date: '2026-09-01', startTime: '09:00', durationMinutes: 45, status: 'scheduled', note: 'Grad' },
  { id: 3, candidateId: 5, instructorId: 2, date: '2026-09-03', startTime: '09:00', durationMinutes: 45, status: 'cancelled', note: null },
]
const instructors = [{ id: 2, firstName: 'Filip', lastName: 'Knežević' }]

test('toLessonRows dodaje instruktora i vremenski raspon', () => {
  const rows = toLessonRows(lessons, instructors)
  assert.equal(rows[0].instructorName, 'Filip Knežević')
  assert.equal(rows[0].timeRange, '10:00 – 11:30')
})

test('sortLessonRows sortira po datumu i ne dira ulaz', () => {
  const rows = toLessonRows(lessons, instructors)
  assert.deepEqual(sortLessonRows(rows, 'date', 'asc').map((r) => r.id), [2, 1, 3])
  assert.deepEqual(rows.map((r) => r.id), [1, 2, 3])
})

test('summarizeLessons broji po statusu i zbraja održane minute', () => {
  assert.deepEqual(summarizeLessons(lessons), { scheduled: 1, completed: 1, cancelled: 1, completedMinutes: 90 })
})

test('allowedStatuses dopušta promjenu samo iz zakazane vožnje', () => {
  assert.deepEqual(allowedStatuses('scheduled'), ['scheduled', 'completed', 'cancelled'])
  assert.deepEqual(allowedStatuses('completed'), ['completed'])
})

test('validateLesson provjerava prošlost i radno vrijeme', () => {
  const base = { instructorId: '2', date: '2026-09-10', startTime: '10:00', durationMinutes: '45', note: '' }
  const ctx = { isNew: true, today: '2026-09-01' }
  assert.deepEqual(validateLesson(base, ctx), {})
  assert.ok(validateLesson({ ...base, date: '2026-08-31' }, ctx).date)
  assert.equal(validateLesson({ ...base, date: '2026-08-31' }, { ...ctx, isNew: false }).date, undefined)
  assert.ok(validateLesson({ ...base, startTime: '06:30' }, ctx).startTime)
  assert.ok(validateLesson({ ...base, startTime: '19:30', durationMinutes: '90' }, ctx).startTime)
})

test('toLessonPayload pretvara tipove', () => {
  const payload = toLessonPayload({ instructorId: '2', date: '2026-09-10', startTime: '10:00', durationMinutes: '90', status: 'scheduled', note: ' ' }, 5)
  assert.equal(payload.candidateId, 5)
  assert.equal(payload.durationMinutes, 90)
  assert.equal(payload.note, null)
})
