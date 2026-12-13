import { EMAIL, compact, isBlank } from './patterns.js'

export const validateLogin = (values) =>
  compact([
    ['email', isBlank(values.email) ? 'Unesite adresu e-pošte.' : !EMAIL.test(values.email.trim()) ? 'Unesite ispravnu adresu e-pošte.' : null],
    ['password', isBlank(values.password) ? 'Unesite lozinku.' : null],
  ])
