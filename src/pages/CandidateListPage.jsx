import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import ConfirmDialog from '../components/ConfirmDialog.jsx'
import DataTable from '../components/DataTable.jsx'
import Pagination from '../components/Pagination.jsx'
import StatusView from '../components/StatusView.jsx'
import CandidateFilters from '../components/candidates/CandidateFilters.jsx'
import CategorySummary from '../components/candidates/CategorySummary.jsx'
import { buildColumns } from '../components/candidates/candidateColumns.jsx'
import { useAuth } from '../hooks/useAuth.js'
import { useCandidates } from '../hooks/useCandidates.js'
import { useConfirmAction } from '../hooks/useConfirmAction.js'
import { useDocumentTitle } from '../hooks/useDocumentTitle.js'
import { useLookups } from '../hooks/useLookups.js'
import { DEFAULT_CONTROLS, countByCategory, processRows } from '../logic/candidates.js'
import { PER_PAGE_OPTIONS } from '../logic/pagination.js'
import { nextSortState } from '../logic/sorting.js'
import { combineStatuses } from '../logic/status.js'
import { removeCandidate } from '../store/candidatesSlice.js'

export default function CandidateListPage() {
  useDocumentTitle('Kandidati')
  const { rows, status: candidatesStatus, error: candidatesError, reload: reloadCandidates } = useCandidates()
  const { categories, status: lookupsStatus, error: lookupsError, reload: reloadLookups } = useLookups()
  const { isAuthenticated } = useAuth()
  const dispatch = useDispatch()

  // Postavke prikaza (pretraga, filtri, sortiranje, stranica) žive samo u ovoj komponenti;
  // popis koji se prikazuje uvijek se izračunava iz njih i iz podataka u storeu.
  const [controls, setControls] = useState(DEFAULT_CONTROLS)
  const update = (patch) => setControls((previous) => ({ ...previous, ...patch }))
  const changeFilter = (patch) => update({ ...patch, page: 1 })

  const canEdit = isAuthenticated
  const confirmDelete = useConfirmAction((row) => dispatch(removeCandidate(row.id)).unwrap())
  const columns = useMemo(
    () => buildColumns({ canEdit, onDelete: confirmDelete.ask }),
    [canEdit, confirmDelete.ask],
  )

  const status = combineStatuses(candidatesStatus, lookupsStatus)
  const result = useMemo(() => processRows(rows, controls), [rows, controls])
  const groups = useMemo(() => countByCategory(rows), [rows])

  const reload = () => {
    reloadCandidates()
    reloadLookups()
  }

  return (
    <>
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
        <h1 className="h3 mb-0">Kandidati</h1>
        {canEdit && (
          <Link className="btn btn-primary" to="/candidates/new">
            Novi kandidat
          </Link>
        )}
      </div>

      <StatusView
        status={status}
        error={candidatesError ?? lookupsError}
        onRetry={reload}
        isEmpty={rows.length === 0}
        emptyMessage="Autoškola još nema evidentiranih kandidata."
      >
        <CategorySummary groups={groups} />
        <CandidateFilters
          controls={controls}
          categories={categories}
          onChange={changeFilter}
          onReset={() => setControls(DEFAULT_CONTROLS)}
        />

        {result.total === 0 ? (
          <div className="text-center text-muted border rounded bg-white p-5">
            Nijedan kandidat ne odgovara pretrazi i filtrima.
          </div>
        ) : (
          <>
            <DataTable
              caption="Popis kandidata"
              columns={columns}
              rows={result.items}
              sort={{ key: controls.sortKey, direction: controls.sortDir }}
              onSort={(key) => update({ ...nextSortState(controls, key), page: 1 })}
            />
            <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mt-3">
              <span className="text-muted small" aria-live="polite">
                Prikazano {result.from}–{result.to} od {result.total}
              </span>
              <Pagination page={result.page} pages={result.pages} onPageChange={(page) => update({ page })} />
              <div className="d-flex align-items-center gap-2">
                <label htmlFor="per-page" className="small mb-0">
                  Zapisa po stranici
                </label>
                <select
                  id="per-page"
                  className="form-select form-select-sm w-auto"
                  value={controls.perPage}
                  onChange={(event) => changeFilter({ perPage: Number(event.target.value) })}
                >
                  {PER_PAGE_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </>
        )}
      </StatusView>

      <ConfirmDialog
        open={Boolean(confirmDelete.target)}
        title="Brisanje kandidata"
        confirmLabel="Obriši"
        busy={confirmDelete.busy}
        error={confirmDelete.error}
        onConfirm={confirmDelete.confirm}
        onCancel={confirmDelete.cancel}
      >
        Želite li obrisati kandidata <strong>{confirmDelete.target?.fullName}</strong>? Brišu se i sve njegove vožnje.
      </ConfirmDialog>
    </>
  )
}
