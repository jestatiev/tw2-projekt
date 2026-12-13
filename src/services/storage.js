import { isTokenExpired } from '../logic/jwt.js'

const KEY = 'autoskola.auth'

// Prijava preživljava osvježavanje stranice jer se token čuva u localStorageu.
export const loadAuth = () => {
  try {
    const stored = JSON.parse(localStorage.getItem(KEY))
    if (!stored?.token || isTokenExpired(stored.token)) return null
    return stored
  } catch {
    return null
  }
}

export const saveAuth = (auth) => {
  try {
    localStorage.setItem(KEY, JSON.stringify(auth))
  } catch (error) {
    console.error('[storage] Prijavu nije moguće spremiti', error)
  }
}

export const clearAuth = () => {
  try {
    localStorage.removeItem(KEY)
  } catch (error) {
    console.error('[storage] Prijavu nije moguće obrisati', error)
  }
}
