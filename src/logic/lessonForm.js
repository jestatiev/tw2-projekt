export const emptyLesson = (instructorId) => ({
  instructorId: instructorId ? String(instructorId) : '',
  date: '',
  startTime: '',
  durationMinutes: '45',
  status: 'scheduled',
  note: '',
})

export const fromLesson = (lesson) => ({
  instructorId: String(lesson.instructorId),
  date: lesson.date,
  startTime: lesson.startTime,
  durationMinutes: String(lesson.durationMinutes),
  status: lesson.status,
  note: lesson.note ?? '',
})

export const toLessonPayload = (values, candidateId) => ({
  candidateId,
  instructorId: Number(values.instructorId),
  date: values.date,
  startTime: values.startTime,
  durationMinutes: Number(values.durationMinutes),
  status: values.status,
  note: values.note.trim() === '' ? null : values.note.trim(),
})
