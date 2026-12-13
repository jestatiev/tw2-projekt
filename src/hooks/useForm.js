import { useCallback, useEffect, useMemo, useRef, useState } from 'react'

// Zajednička logika obrazaca: vrijednosti, provjera na klijentu, pogreške poslužitelja po poljima
// i zaštita od dvostruke predaje.
export const useForm = ({ initialValues, validate, onSubmit }) => {
  const [values, setValues] = useState(initialValues)
  const [touched, setTouched] = useState({})
  const [serverErrors, setServerErrors] = useState({})
  const [formError, setFormError] = useState(null)
  const [submitCount, setSubmitCount] = useState(0)
  const [focusRequest, setFocusRequest] = useState(0)
  const [submitting, setSubmitting] = useState(false)
  const submittingRef = useRef(false)
  const formRef = useRef(null)

  const clientErrors = useMemo(() => validate(values), [validate, values])

  // Pogreška se prikazuje kad je polje dirnuto, nakon pokušaja predaje, ili ako dolazi s poslužitelja.
  const errors = useMemo(
    () =>
      Object.fromEntries(
        Object.keys({ ...clientErrors, ...serverErrors })
          .filter((name) => serverErrors[name] || submitCount > 0 || touched[name])
          .map((name) => [name, serverErrors[name] ?? clientErrors[name]])
          .filter(([, message]) => Boolean(message)),
      ),
    [clientErrors, serverErrors, submitCount, touched],
  )

  const handleChange = useCallback((event) => {
    const { name, type, checked, value } = event.target
    setValues((previous) => ({ ...previous, [name]: type === 'checkbox' ? checked : value }))
    setServerErrors(({ [name]: _removed, ...rest }) => rest)
  }, [])

  const handleBlur = useCallback((event) => {
    const { name } = event.target
    setTouched((previous) => ({ ...previous, [name]: true }))
  }, [])

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (submittingRef.current) return // zaštita od dvostruke predaje
    setSubmitCount((count) => count + 1)
    setFormError(null)
    if (Object.keys(clientErrors).length > 0) {
      setFocusRequest((count) => count + 1)
      return
    }

    submittingRef.current = true
    setSubmitting(true)
    try {
      await onSubmit(values)
    } catch (error) {
      setServerErrors(error?.fields ?? {})
      setFormError(error?.message ?? 'Došlo je do neočekivane pogreške.')
      setFocusRequest((count) => count + 1)
    } finally {
      submittingRef.current = false
      setSubmitting(false)
    }
  }

  // Fokus na prvo neispravno polje nakon neuspjele predaje (pristupačnost tipkovnicom).
  useEffect(() => {
    if (focusRequest > 0) formRef.current?.querySelector('[aria-invalid="true"]')?.focus()
  }, [focusRequest])

  const field = (name) => ({
    name,
    value: values[name],
    error: errors[name],
    onChange: handleChange,
    onBlur: handleBlur,
  })

  return { values, field, formError, submitting, handleSubmit, formRef }
}
