import { createAction, createAsyncThunk, createSlice, isAnyOf } from '@reduxjs/toolkit'
import { candidatesService } from '../services/candidatesService.js'
import { STATUS } from '../logic/status.js'
import { serializeError } from './serializeError.js'

const initialState = {
  items: [],
  status: STATUS.IDLE,
  error: null,
  // Keširanje s poništavanjem: popis se dohvaća jednom, a izmjena ga označi zastarjelim.
  stale: false,
}


export const fetchCandidates = createAsyncThunk(
  'candidates/fetch',
  async (_, { rejectWithValue }) => {
    try {
      return await candidatesService.list()
    } catch (error) {
      return rejectWithValue(serializeError(error))
    }
  },
  {
    // Ako je popis već učitan i svjež, zahtjev se ne šalje.
    condition: (_, { getState }) => {
      const { status, stale } = getState().candidates
      return status !== STATUS.LOADING && (status !== STATUS.SUCCEEDED || stale)
    },
  },
)


const candidatesSlice = createSlice({
  name: 'candidates',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCandidates.pending, (state) => {
        state.status = STATUS.LOADING
        state.error = null
        state.stale = false
      })
      .addCase(fetchCandidates.fulfilled, (state, action) => {
        state.items = action.payload
        state.status = STATUS.SUCCEEDED
      })
      .addCase(fetchCandidates.rejected, (state, action) => {
        state.status = STATUS.FAILED
        state.error = action.payload ?? serializeError(action.error)
      })
  },
})

export default candidatesSlice.reducer
