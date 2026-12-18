import { configureStore } from '@reduxjs/toolkit'
import candidatesReducer from './candidatesSlice.js'
import lookupsReducer from './lookupsSlice.js'
import authReducer from './authSlice.js'
import lessonsReducer from './lessonsSlice.js'
import { clearAuth, saveAuth } from '../services/storage.js'

export const store = configureStore({
  reducer: {
    candidates: candidatesReducer,
    lookups: lookupsReducer,
    auth: authReducer,
    lessons: lessonsReducer,
  },
})

// Perzistencija prijave: pri svakoj promjeni tokena ili korisnika zapiši (ili obriši) ga u localStorage.
let lastSaved = store.getState().auth
store.subscribe(() => {
  const { token, user } = store.getState().auth
  if (token === lastSaved.token && user === lastSaved.user) return
  lastSaved = { token, user }
  if (token) saveAuth({ token, user })
  else clearAuth()
})
