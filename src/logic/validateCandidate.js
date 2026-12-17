import { CANDIDATE_NUMBER, EMAIL, PHONE, compact, isBlank, isValidDate, yearsBetween } from './patterns.js'

const MIN_AGE = 16

const nameError = (value, label) => {
  if (isBlank(value)) return `Unesite ${label}.`
  const length = value.trim().length
  return length < 2 || length > 40 ? 'Unesite 2 do 40 znakova.' : null
}

const optionalPattern = (value, pattern, message) => (isBlank(value) || pattern.test(value.trim()) ? null : message)

const birthDateError = (value, today) => {
  if (isBlank(value)) return 'Unesite datum rođenja.'
  if (!isValidDate(value)) return 'Datum nije ispravan.'
  if (value > today) return 'Datum rođenja ne može biti u budućnosti.'
  return yearsBetween(value, today) < MIN_AGE ? 'Kandidat mora imati najmanje 16 godina.' : null
}

const enrolledAtError = (value) => {
  if (isBlank(value)) return 'Unesite datum upisa.'
  return isValidDate(value) ? null : 'Datum nije ispravan.'
}

// "today" se prima kao argument kako bi funkcija ostala čista i ispitljiva.
export const validateCandidate = (values, today) =>
  compact([
    ['firstName', nameError(values.firstName, 'ime')],
    ['lastName', nameError(values.lastName, 'prezime')],
    [
      'candidateNumber',
      isBlank(values.candidateNumber)
        ? 'Unesite broj kandidata.'
        : !CANDIDATE_NUMBER.test(values.candidateNumber.trim())
          ? 'Broj kandidata mora biti u obliku AK-2026-001.'
          : null,
    ],
    ['categoryId', isBlank(values.categoryId) ? 'Odaberite kategoriju.' : null],
    ['dateOfBirth', birthDateError(values.dateOfBirth, today)],
    ['enrolledAt', enrolledAtError(values.enrolledAt)],
    ['email', optionalPattern(values.email, EMAIL, 'Unesite ispravnu adresu e-pošte.')],
    ['phone', optionalPattern(values.phone, PHONE, 'Unesite ispravan broj telefona.')],
  ])
