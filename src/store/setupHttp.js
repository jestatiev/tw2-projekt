import { configureHttp } from '../services/http.js'
import { sessionExpired } from './authSlice.js'

// Povezuje servisni sloj sa storeom: odavde http.js zna token i što učiniti kad on istekne.
export const setupHttp = (store) =>
  configureHttp({
    getToken: () => store.getState().auth.token,
    onUnauthorized: () => store.dispatch(sessionExpired()),
  })
