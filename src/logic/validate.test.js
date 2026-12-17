import { test } from 'node:test'
import assert from 'node:assert/strict'
import { validateLogin } from './validateLogin.js'
import { validateCandidate } from './validateCandidate.js'
import { emptyCandidate, fromCandidate, toCandidatePayload } from './candidateForm.js'
import { yearsBetween } from './patterns.js'

const valid = {
  firstName: 'Ana',
  lastName: 'Horvat',
  candidateNumber: 'AK-2026-123',
  categoryId: '2',
  instructorId: '',
  dateOfBirth: '2000-05-10',
  email: '',
  phone: '',
  enrolledAt: '2026-01-10',
  theoryPassed: false,
}

test('validateLogin traži ispravnu e-poštu i lozinku', () => {
  assert.deepEqual(Object.keys(validateLogin({ email: '', password: '' })), ['email', 'password'])
  assert.deepEqual(validateLogin({ email: 'a@b.hr', password: 'x' }), {})
})

test('validateCandidate prihvaća ispravan unos', () => {
  assert.deepEqual(validateCandidate(valid, '2026-06-01'), {})
})

test('validateCandidate provjerava oblik broja kandidata', () => {
  assert.ok(validateCandidate({ ...valid, candidateNumber: 'AK-26-1' }, '2026-06-01').candidateNumber)
})

test('validateCandidate traži najmanje 16 godina', () => {
  assert.ok(validateCandidate({ ...valid, dateOfBirth: '2012-01-01' }, '2026-06-01').dateOfBirth)
  assert.equal(validateCandidate({ ...valid, dateOfBirth: '2010-06-01' }, '2026-06-01').dateOfBirth, undefined)
  assert.ok(validateCandidate({ ...valid, dateOfBirth: '2010-06-02' }, '2026-06-01').dateOfBirth)
})

test('yearsBetween računa navršene godine', () => {
  assert.equal(yearsBetween('2000-06-02', '2026-06-01'), 25)
  assert.equal(yearsBetween('2000-06-01', '2026-06-01'), 26)
})

test('toCandidatePayload pretvara prazna polja u null i brojeve u brojeve', () => {
  const payload = toCandidatePayload({ ...valid, firstName: '  Ana ', instructorId: '7' })
  assert.equal(payload.firstName, 'Ana')
  assert.equal(payload.categoryId, 2)
  assert.equal(payload.instructorId, 7)
  assert.equal(payload.email, null)
})

test('fromCandidate i emptyCandidate daju tekstualne vrijednosti za obrazac', () => {
  const form = fromCandidate({ ...valid, categoryId: 2, instructorId: null, email: null, phone: null })
  assert.equal(form.categoryId, '2')
  assert.equal(form.instructorId, '')
  assert.equal(emptyCandidate('2026-06-01').enrolledAt, '2026-06-01')
})
