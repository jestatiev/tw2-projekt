import { useEffect, useRef } from 'react'
import Alert from './Alert.jsx'

// Potvrda radnje preko izvornog <dialog> elementa: preglednik sam zadržava fokus unutar dijaloga
// i zatvara ga tipkom Esc, pa je dostupan tipkovnicom bez dodatnog koda.
export default function ConfirmDialog({ open, title, confirmLabel = 'Potvrdi', busy, error, onConfirm, onCancel, children }) {
  const dialogRef = useRef(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  return (
    <dialog
      ref={dialogRef}
      className="confirm-dialog"
      aria-labelledby="confirm-title"
      onCancel={(event) => {
        event.preventDefault()
        onCancel()
      }}
    >
      <h2 id="confirm-title" className="h5">
        {title}
      </h2>
      <p>{children}</p>
      {error && <Alert variant="danger">{error}</Alert>}
      <div className="d-flex justify-content-end gap-2">
        <button type="button" className="btn btn-outline-secondary" onClick={onCancel} disabled={busy}>
          Odustani
        </button>
        <button type="button" className="btn btn-danger" onClick={onConfirm} disabled={busy} aria-busy={busy}>
          {busy ? 'Brisanje…' : confirmLabel}
        </button>
      </div>
    </dialog>
  )
}
