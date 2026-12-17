import { useCallback, useState } from 'react'

// Brisanje uz potvrdu: ask(zapis) otvara dijalog, confirm() izvršava radnju, cancel() zatvara.
export const useConfirmAction = (action) => {
  const [target, setTarget] = useState(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState(null)

  const ask = useCallback((item) => {
    setError(null)
    setTarget(item)
  }, [])

  const cancel = useCallback(() => {
    if (!busy) setTarget(null)
  }, [busy])

  const confirm = async () => {
    setBusy(true)
    setError(null)
    try {
      await action(target)
      setTarget(null)
    } catch (caught) {
      setError(caught?.message ?? 'Radnja nije uspjela.')
    } finally {
      setBusy(false)
    }
  }

  return { target, busy, error, ask, cancel, confirm }
}
