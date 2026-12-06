import { useId } from 'react'

export default function SearchBox({ value, onChange, label = 'Pretraga', placeholder }) {
  const id = useId()
  return (
    <div>
      <label htmlFor={id} className="form-label small mb-1">
        {label}
      </label>
      <input
        id={id}
        type="search"
        className="form-control"
        value={value}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
      />
    </div>
  )
}
