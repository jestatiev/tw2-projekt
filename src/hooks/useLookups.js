import { useCallback, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchLookups } from '../store/lookupsSlice.js'
import { selectLookups } from '../store/selectors.js'

// Kategorije vozila i instruktori: potrebni za popis, obrasce i detalje.
export const useLookups = () => {
  const dispatch = useDispatch()
  const { categories, instructors, status, error } = useSelector(selectLookups)

  const reload = useCallback(() => dispatch(fetchLookups()), [dispatch])
  useEffect(() => {
    reload()
  }, [reload])

  return { categories, instructors, status, error, reload }
}
