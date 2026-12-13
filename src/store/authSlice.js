import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { authService } from '../services/authService.js'
import { loadAuth } from '../services/storage.js'
import { STATUS } from '../logic/status.js'
import { serializeError } from './serializeError.js'

// Početno stanje čita spremljenu prijavu, pa prijava preživljava osvježavanje stranice.
const stored = loadAuth()

const initialState = {
  token: stored?.token ?? null,
  user: stored?.user ?? null,
  status: STATUS.IDLE,
  error: null,
  sessionExpired: false,
}

export const login = createAsyncThunk('auth/login', async ({ email, password }, { rejectWithValue }) => {
  try {
    return await authService.login(email.trim(), password)
  } catch (error) {
    return rejectWithValue(serializeError(error))
  }
})

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout: () => ({ ...initialState, token: null, user: null }),
    // Poziva se s jednog mjesta (services/http.js) kad poslužitelj odbije token.
    sessionExpired: () => ({ ...initialState, token: null, user: null, sessionExpired: true }),
  },
  extraReducers: (builder) => {
    builder
      .addCase(login.pending, (state) => {
        state.status = STATUS.LOADING
        state.error = null
      })
      .addCase(login.fulfilled, (state, action) => {
        state.status = STATUS.SUCCEEDED
        state.token = action.payload.token
        state.user = action.payload.user
        state.sessionExpired = false
      })
      .addCase(login.rejected, (state, action) => {
        state.status = STATUS.FAILED
        state.error = action.payload ?? serializeError(action.error)
      })
  },
})

export const { logout, sessionExpired } = authSlice.actions
export default authSlice.reducer
