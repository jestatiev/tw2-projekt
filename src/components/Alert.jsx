export default function Alert({ variant = 'info', children }) {
  // Pogreške se čitaču zaslona najavljuju odmah, ostalo pristojno.
  return (
    <div className={`alert alert-${variant}`} role={variant === 'danger' ? 'alert' : 'status'}>
      {children}
    </div>
  )
}
