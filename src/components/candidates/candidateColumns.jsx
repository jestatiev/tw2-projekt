import { Link } from 'react-router-dom'
import { formatDate } from '../../logic/format.js'

// Stupci tablice kandidata. Zaglavlja i prikaz ćelija žive ovdje, a ne u stranici.
export const buildColumns = ({ canEdit, onDelete }) => [
  { key: 'candidateNumber', header: 'Broj', sortable: true, render: (row) => row.candidateNumber },
  { key: 'fullName', header: 'Kandidat', sortable: true, render: (row) => row.fullName },
  {
    key: 'categoryCode',
    header: 'Kategorija',
    sortable: true,
    render: (row) => (
      <span className="badge text-bg-secondary" title={row.categoryName}>
        {row.categoryCode}
      </span>
    ),
  },
  {
    key: 'instructorName',
    header: 'Instruktor',
    sortable: true,
    className: 'd-none d-md-table-cell',
    render: (row) => row.instructorName,
  },
  {
    key: 'enrolledAt',
    header: 'Upisan',
    sortable: true,
    className: 'd-none d-sm-table-cell',
    render: (row) => formatDate(row.enrolledAt),
  },
  {
    key: 'theoryPassed',
    header: 'Teorija',
    sortable: true,
    render: (row) =>
      row.theoryPassed ? (
        <span className="badge text-bg-success">Položena</span>
      ) : (
        <span className="badge text-bg-warning">Nije položena</span>
      ),
  },
  {
    key: 'actions',
    header: 'Radnje',
    sortable: false,
    render: (row) => (
      <div className="d-flex flex-wrap gap-1">
        <Link className="btn btn-outline-primary btn-sm" to={`/candidates/${row.id}`}>
          Detalji
        </Link>
        {canEdit && (
          <>
            <Link className="btn btn-outline-secondary btn-sm" to={`/candidates/${row.id}/edit`}>
              Uredi
            </Link>
            <button type="button" className="btn btn-outline-danger btn-sm" onClick={() => onDelete(row)}>
              Obriši
            </button>
          </>
        )}
      </div>
    ),
  },
]
