import { useId } from 'react'
import SearchBox from '../SearchBox.jsx'

export default function CandidateFilters({ controls, categories, onChange, onReset }) {
  const categoryId = useId()
  const theoryId = useId()

  return (
    <form className="row g-2 align-items-end mb-3" role="search" onSubmit={(event) => event.preventDefault()}>
      <div className="col-12 col-md-4">
        <SearchBox
          label="Pretraga"
          placeholder="Ime, broj kandidata, e-pošta…"
          value={controls.term}
          onChange={(term) => onChange({ term })}
        />
      </div>
      <div className="col-6 col-md-3">
        <label htmlFor={categoryId} className="form-label small mb-1">
          Kategorija
        </label>
        <select
          id={categoryId}
          className="form-select"
          value={controls.categoryId}
          onChange={(event) => onChange({ categoryId: event.target.value })}
        >
          <option value="">Sve kategorije</option>
          {categories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.code} – {category.name}
            </option>
          ))}
        </select>
      </div>
      <div className="col-6 col-md-3">
        <label htmlFor={theoryId} className="form-label small mb-1">
          Ispit iz propisa
        </label>
        <select
          id={theoryId}
          className="form-select"
          value={controls.theory}
          onChange={(event) => onChange({ theory: event.target.value })}
        >
          <option value="all">Svi</option>
          <option value="passed">Položen</option>
          <option value="pending">Nije položen</option>
        </select>
      </div>
      <div className="col-12 col-md-2">
        <button type="button" className="btn btn-outline-secondary w-100" onClick={onReset}>
          Očisti
        </button>
      </div>
    </form>
  )
}
