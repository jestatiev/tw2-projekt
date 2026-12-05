import { configureStore } from '@reduxjs/toolkit'
import candidatesReducer from './candidatesSlice.js'
import lookupsReducer from './lookupsSlice.js'

export const store = configureStore({
  reducer: {
    candidates: candidatesReducer,
    lookups: lookupsReducer,
  },
})

