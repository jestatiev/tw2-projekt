import { createAction, createAsyncThunk, createSlice, isAnyOf } from '@reduxjs/toolkit'
import { lessonsService } from '../services/lessonsService.js'
import { STATUS } from '../logic/status.js'
import { serializeError } from './serializeError.js'
import { removeCandidate } from './candidatesSlice.js'

// Slice čuva vožnje samo jednog kandidata (onog čiji se detalj trenutno gleda).
const initialState = {
  items: [],
  candidateId: null,
  status: STATUS.IDLE,
  error: null,
  stale: false,
  mutation: { status: STATUS.IDLE, error: null },
}

const invalidateLessons = createAction('lessons/invalidate')

export const fetchLessons = createAsyncThunk(
  'lessons/fetch',
  async (candidateId, { rejectWithValue }) => {
    try {
      return await lessonsService.listForCandidate(candidateId)
    } catch (error) {
      return rejectWithValue(serializeError(error))
    }
  },
  {
    condition: (candidateId, { getState }) => {
      const { candidateId: loadedFor, status, stale } = getState().lessons
      const sameCandidate = loadedFor === candidateId
      if (sameCandidate && status === STATUS.LOADING) return false
      return !sameCandidate || status !== STATUS.SUCCEEDED || stale
    },
  },
)

const withRefresh = (type, run) =>
  createAsyncThunk(type, async (arg, { dispatch, rejectWithValue }) => {
    try {
      const result = await run(arg)
      dispatch(invalidateLessons())
      await dispatch(fetchLessons(arg.candidateId))
      return result
    } catch (error) {
      return rejectWithValue(serializeError(error))
    }
  })

export const saveLesson = withRefresh('lessons/save', ({ id, data }) =>
  id ? lessonsService.update(id, data) : lessonsService.create(data),
)

export const changeLessonStatus = withRefresh('lessons/status', ({ id, status }) =>
  lessonsService.setStatus(id, status),
)

export const removeLesson = withRefresh('lessons/remove', ({ id }) => lessonsService.remove(id))

const mutations = [saveLesson, changeLessonStatus, removeLesson]

const lessonsSlice = createSlice({
  name: 'lessons',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchLessons.pending, (state, action) => {
        if (state.candidateId !== action.meta.arg) state.items = []
        state.candidateId = action.meta.arg
        state.status = STATUS.LOADING
        state.error = null
        state.stale = false
      })
      .addCase(fetchLessons.fulfilled, (state, action) => {
        if (state.candidateId !== action.meta.arg) return
        state.items = action.payload
        state.status = STATUS.SUCCEEDED
      })
      .addCase(fetchLessons.rejected, (state, action) => {
        if (state.candidateId !== action.meta.arg) return
        state.status = STATUS.FAILED
        state.error = action.payload ?? serializeError(action.error)
      })
      .addCase(invalidateLessons, (state) => {
        state.stale = true
      })
      // Brisanjem kandidata poslužitelj briše i njegove vožnje.
      .addCase(removeCandidate.fulfilled, () => initialState)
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

export default lessonsSlice.reducer
