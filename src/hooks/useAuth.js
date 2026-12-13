import { useCallback } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { login, logout } from '../store/authSlice.js'
import { selectAuth } from '../store/selectors.js'

export const useAuth = () => {
  const dispatch = useDispatch()
  const { token, user, sessionExpired } = useSelector(selectAuth)

  // unwrap() baca pogrešku (s porukom i poljima poslužitelja) pa je obrazac može prikazati.
  const signIn = useCallback((credentials) => dispatch(login(credentials)).unwrap(), [dispatch])
  const signOut = useCallback(() => dispatch(logout()), [dispatch])

  return { user, isAuthenticated: Boolean(token), sessionExpired, signIn, signOut }
}
