import { createSelector } from '@reduxjs/toolkit'
import { toRows } from '../logic/candidates.js'

export const selectCandidatesState = (state) => state.candidates
export const selectLookups = (state) => state.lookups
export const selectAuth = (state) => state.auth
export const selectLessonsState = (state) => state.lessons

// Izvedeni podatak: kandidati spojeni s kategorijom i instruktorom.
// Računa se iz središnjeg stanja i ne sprema se nigdje drugdje.
export const selectCandidateRows = createSelector(
  [(state) => state.candidates.items, (state) => state.lookups.categories, (state) => state.lookups.instructors],
  toRows,
)
