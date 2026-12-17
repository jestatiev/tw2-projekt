// Pretvorba između zapisa kandidata i vrijednosti obrasca (u obrascu je sve tekst).

export const emptyCandidate = (today) => ({
  firstName: '',
  lastName: '',
  candidateNumber: '',
  categoryId: '',
  instructorId: '',
  dateOfBirth: '',
  email: '',
  phone: '',
  enrolledAt: today,
  theoryPassed: false,
})

export const fromCandidate = (candidate) => ({
  firstName: candidate.firstName,
  lastName: candidate.lastName,
  candidateNumber: candidate.candidateNumber,
  categoryId: String(candidate.categoryId),
  instructorId: candidate.instructorId ? String(candidate.instructorId) : '',
  dateOfBirth: candidate.dateOfBirth,
  email: candidate.email ?? '',
  phone: candidate.phone ?? '',
  enrolledAt: candidate.enrolledAt,
  theoryPassed: Boolean(candidate.theoryPassed),
})

const orNull = (value) => (value.trim() === '' ? null : value.trim())

export const toCandidatePayload = (values) => ({
  firstName: values.firstName.trim(),
  lastName: values.lastName.trim(),
  candidateNumber: values.candidateNumber.trim(),
  categoryId: Number(values.categoryId),
  instructorId: values.instructorId === '' ? null : Number(values.instructorId),
  dateOfBirth: values.dateOfBirth,
  email: orNull(values.email),
  phone: orNull(values.phone),
  enrolledAt: values.enrolledAt,
  theoryPassed: values.theoryPassed,
})
