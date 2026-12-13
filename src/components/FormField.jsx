import { useId } from 'react'

// Polje obrasca s povezanom oznakom (label/htmlFor), porukom pogreške i ARIA atributima.
// as: 'input' (zadano), 'select' ili 'textarea'. Za type="checkbox" iscrtava se kvačica.
export default function FormField({
  label,
  name,
  value,
  error,
  hint,
  required = false,
  as: Control = 'input',
  type,
  children,
  ...rest
}) {
  const id = useId()
  const errorId = `${id}-error`
  const hintId = `${id}-hint`
  const describedBy = [error && errorId, hint && hintId].filter(Boolean).join(' ') || undefined
  const shared = {
    id,
    name,
    'aria-invalid': error ? 'true' : undefined,
    'aria-describedby': describedBy,
    'aria-required': required || undefined,
    ...rest,
  }

  const message = error && (
    <div id={errorId} className="invalid-feedback d-block">
      {error}
    </div>
  )

  if (type === 'checkbox') {
    return (
      <div className="form-check">
        <input {...shared} type="checkbox" className="form-check-input" checked={Boolean(value)} />
        <label className="form-check-label" htmlFor={id}>
          {label}
        </label>
        {message}
      </div>
    )
  }

  const className = `${Control === 'select' ? 'form-select' : 'form-control'}${error ? ' is-invalid' : ''}`

  return (
    <div>
      <label htmlFor={id} className="form-label">
        {label}
        {required && <span aria-hidden="true"> *</span>}
      </label>
      <Control {...shared} type={Control === 'input' ? type : undefined} value={value ?? ''} className={className}>
        {children}
      </Control>
      {hint && (
        <div id={hintId} className="form-text">
          {hint}
        </div>
      )}
      {message}
    </div>
  )
}
