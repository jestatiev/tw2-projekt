import { endTime, fullName } from './format.js'
import { sortRows } from './sorting.js'

export const LESSON_STATUS_LABELS = Object.freeze({
  scheduled: 'Zakazana',
  completed: 'Održana',
  cancelled: 'Otkazana',
})

// Poslužitelj dopušta samo prijelaze scheduled → completed ili cancelled.
export const allowedStatuses = (current) =>
  current === 'scheduled' ? ['scheduled', 'completed', 'cancelled'] : [current]

export const toLessonRows = (lessons, instructors) =>
  lessons.map((lesson) => ({
    ...lesson,
    instructorName: fullName(instructors.find((instructor) => instructor.id === lesson.instructorId)) || '—',
    timeRange: `${lesson.startTime} – ${endTime(lesson.startTime, lesson.durationMinutes)}`,
  }))

export const LESSON_SORT_ACCESSORS = Object.freeze({
  date: (row) => `${row.date} ${row.startTime}`,
  instructorName: (row) => row.instructorName,
  durationMinutes: (row) => row.durationMinutes,
  status: (row) => LESSON_STATUS_LABELS[row.status],
  note: (row) => row.note ?? '',
})

export const sortLessonRows = (rows, key, direction) => sortRows(rows, LESSON_SORT_ACCESSORS, key, direction)

// Sažetak vožnji: broj po statusu i ukupno minuta održanih vožnji (reduce).
export const summarizeLessons = (lessons) =>
  lessons.reduce(
    (summary, lesson) => ({
      ...summary,
      [lesson.status]: (summary[lesson.status] ?? 0) + 1,
      completedMinutes: summary.completedMinutes + (lesson.status === 'completed' ? lesson.durationMinutes : 0),
    }),
    { scheduled: 0, completed: 0, cancelled: 0, completedMinutes: 0 },
  )
