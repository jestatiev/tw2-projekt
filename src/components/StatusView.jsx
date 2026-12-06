import { STATUS } from '../logic/status.js'
import Alert from './Alert.jsx'

// Obrađuje pet stanja zahtjeva: mirovanje, učitavanje, pogrešku, prazan rezultat i uspjeh.
// Prazan rezultat (uspjeh bez zapisa) namjerno izgleda drukčije od pogreške.
export default function StatusView({ status, error, isEmpty = false, emptyMessage, onRetry, children }) {
  if (status === STATUS.IDLE) {
    return (
      <p className="text-muted" role="status">
        Podaci još nisu učitani.
      </p>
    )
  }

  if (status === STATUS.LOADING) {
    return (
      <div className="d-flex align-items-center gap-2 py-4" role="status">
        <div className="spinner-border spinner-border-sm" aria-hidden="true" />
        <span>Učitavanje…</span>
      </div>
    )
  }

  if (status === STATUS.FAILED) {
    return (
      <Alert variant="danger">
        <p className="mb-2">{error?.message ?? 'Došlo je do pogreške.'}</p>
        {onRetry && (
          <button type="button" className="btn btn-outline-danger btn-sm" onClick={onRetry}>
            Pokušaj ponovno
          </button>
        )}
      </Alert>
    )
  }

  if (isEmpty) {
    return <div className="text-center text-muted border rounded bg-white p-5">{emptyMessage}</div>
  }

  return children
}
