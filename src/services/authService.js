import { http } from './http.js'

export const authService = {
  // Pogrešna lozinka također vraća 401, ali to nije "istekla sesija".
  login: (email, password) => http.post('/login', { email, password }, { skipUnauthorizedHandler: true }),
}
