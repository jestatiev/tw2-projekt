import { useCallback, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchCandidates } from '../store/candidatesSlice.js'
import { selectCandidateRows, selectCandidatesState } from '../store/selectors.js'

// Osigurava da su kandidati učitani i vraća ih spojene s kategorijom i instruktorom.
// Zahtjev se šalje samo ako podaci nisu već u kešu (vidi condition u candidatesSlice).
export const useCandidates = () => {
  const dispatch = useDispatch()
  const rows = useSelector(selectCandidateRows)
  const { status, error } = useSelector(selectCandidatesState)

  const reload = useCallback(() => dispatch(fetchCandidates()), [dispatch])
  useEffect(() => {
    reload()
  }, [reload])

  return { rows, status, error, reload }
}
