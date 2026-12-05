import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { lookupsService } from '../services/lookupsService.js'
import { STATUS } from '../logic/status.js'
import { serializeError } from './serializeError.js'

const initialState = { categories: [], instructors: [], status: STATUS.IDLE, error: null }

// Šifrarnici se mijenjaju rijetko, pa se dohvaćaju jednom (keširanje).
export const fetchLookups = createAsyncThunk(
  'lookups/fetch',
  async (_, { rejectWithValue }) => {
    try {
      const [categories, instructors] = await Promise.all([
        lookupsService.categories(),
        lookupsService.instructors(),
      ])
      return { categories, instructors }
    } catch (error) {
      return rejectWithValue(serializeError(error))
    }
  },
  {
    condition: (_, { getState }) => [STATUS.IDLE, STATUS.FAILED].includes(getState().lookups.status),
  },
)

const lookupsSlice = createSlice({
  name: 'lookups',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchLookups.pending, (state) => {
        state.status = STATUS.LOADING
        state.error = null
      })
      .addCase(fetchLookups.fulfilled, (state, action) => {
        state.categories = action.payload.categories
        state.instructors = action.payload.instructors
        state.status = STATUS.SUCCEEDED
      })
      .addCase(fetchLookups.rejected, (state, action) => {
        state.status = STATUS.FAILED
        state.error = action.payload ?? serializeError(action.error)
      })
  },
})

export default lookupsSlice.reducer
