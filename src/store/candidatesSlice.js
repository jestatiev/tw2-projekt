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
  mutation: { status: STATUS.IDLE, error: null },
}

const invalidateCandidates = createAction('candidates/invalidate')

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

// Izmjena na poslužitelju → poništi keš → ponovno dohvati popis → tek onda vrati rezultat.
const withRefresh = (type, run) =>
  createAsyncThunk(type, async (arg, { dispatch, rejectWithValue }) => {
    try {
      const result = await run(arg)
      dispatch(invalidateCandidates())
      await dispatch(fetchCandidates())
      return result
    } catch (error) {
      return rejectWithValue(serializeError(error))
    }
  })

export const saveCandidate = withRefresh('candidates/save', ({ id, data }) =>
  id ? candidatesService.update(id, data) : candidatesService.create(data),
)

export const removeCandidate = withRefresh('candidates/remove', (id) =>
  candidatesService.remove(id).then(() => id),
)

const mutations = [saveCandidate, removeCandidate]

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
      .addCase(invalidateCandidates, (state) => {
        state.stale = true
      })
      .addMatcher(isAnyOf(...mutations.map((thunk) => thunk.pending)), (state) => {
        state.mutation = { status: STATUS.LOADING, error: null }
      })
      .addMatcher(isAnyOf(...mutations.map((thunk) => thunk.fulfilled)), (state) => {
        state.mutation = { status: STATUS.SUCCEEDED, error: null }
      })
      .addMatcher(isAnyOf(...mutations.map((thunk) => thunk.rejected)), (state, action) => {
        state.mutation = { status: STATUS.FAILED, error: action.payload ?? serializeError(action.error) }
      })
  },
})

export default candidatesSlice.reducer
