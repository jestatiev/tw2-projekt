import { useEffect, useMemo, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link, useOutletContext } from 'react-router-dom'
import Alert from '../components/Alert.jsx'
import ConfirmDialog from '../components/ConfirmDialog.jsx'
import DataTable from '../components/DataTable.jsx'
import StatusBadge from '../components/StatusBadge.jsx'
import StatusView from '../components/StatusView.jsx'
import { useAuth } from '../hooks/useAuth.js'
import { useConfirmAction } from '../hooks/useConfirmAction.js'
import { useLookups } from '../hooks/useLookups.js'
import { formatDate, formatDuration } from '../logic/format.js'
import { sortLessonRows, summarizeLessons, toLessonRows } from '../logic/lessons.js'
import { nextSortState } from '../logic/sorting.js'
import { STATUS, combineStatuses } from '../logic/status.js'
import { changeLessonStatus, fetchLessons, removeLesson } from '../store/lessonsSlice.js'
import { selectLessonsState } from '../store/selectors.js'

// Popis vožnji kandidata: povezani zapisi prikazani na detalju (ugniježđena index ruta).
export default function LessonsPanel() {
  const { candidate } = useOutletContext()
  const dispatch = useDispatch()
  const { isAuthenticated } = useAuth()
  const { instructors, status: lookupsStatus, error: lookupsError, reload: reloadLookups } = useLookups()
  const lessons = useSelector(selectLessonsState)
  const [sort, setSort] = useState({ sortKey: 'date', sortDir: 'asc' })
  const [actionError, setActionError] = useState(null)

  useEffect(() => {
    dispatch(fetchLessons(candidate.id))
  }, [dispatch, candidate.id])

  const lessonsStatus = lessons.candidateId === candidate.id ? lessons.status : STATUS.LOADING
  const status = combineStatuses(lookupsStatus, lessonsStatus)

  const rows = useMemo(
    () => sortLessonRows(toLessonRows(lessons.items, instructors), sort.sortKey, sort.sortDir),
    [lessons.items, instructors, sort],
  )
  const summary = useMemo(() => summarizeLessons(lessons.items), [lessons.items])

  const confirmDelete = useConfirmAction((row) =>
    dispatch(removeLesson({ candidateId: candidate.id, id: row.id })).unwrap(),
  )

  const setStatus = async (row, nextStatus) => {
    setActionError(null)
    try {
      await dispatch(changeLessonStatus({ candidateId: candidate.id, id: row.id, status: nextStatus })).unwrap()
    } catch (error) {
      setActionError(error.message)
    }
  }

  const allColumns = [
    {
      key: 'date',
      header: 'Termin',
      sortable: true,
      render: (row) => (
        <>
          {formatDate(row.date)}
          <br />
          <span className="text-muted small">{row.timeRange}</span>
        </>
      ),
    },
    { key: 'instructorName', header: 'Instruktor', sortable: true, className: 'd-none d-md-table-cell', render: (row) => row.instructorName },
    { key: 'durationMinutes', header: 'Trajanje', sortable: true, className: 'd-none d-sm-table-cell', render: (row) => formatDuration(row.durationMinutes) },
    { key: 'status', header: 'Status', sortable: true, render: (row) => <StatusBadge status={row.status} /> },
    { key: 'note', header: 'Napomena', sortable: true, className: 'd-none d-lg-table-cell', render: (row) => row.note ?? '—' },
    {
      key: 'actions',
      header: 'Radnje',
      sortable: false,
      render: (row) =>
        (
          <div className="d-flex flex-wrap gap-1">
            {row.status === 'scheduled' && (
              <>
                <button type="button" className="btn btn-outline-success btn-sm" onClick={() => setStatus(row, 'completed')}>
                  Održana
                </button>
                <button type="button" className="btn btn-outline-secondary btn-sm" onClick={() => setStatus(row, 'cancelled')}>
                  Otkaži
                </button>
              </>
            )}
            <Link className="btn btn-outline-primary btn-sm" to={`lessons/${row.id}/edit`}>
              Uredi
            </Link>
            <button type="button" className="btn btn-outline-danger btn-sm" onClick={() => confirmDelete.ask(row)}>
              Obriši
            </button>
          </div>
        ),
    },
  ]
  // Neprijavljeni korisnik vidi popis, ali ne i stupac s radnjama.
  const columns = allColumns.filter((column) => column.key !== 'actions' || isAuthenticated)

  return (
    <section aria-labelledby="lessons-heading">
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
        <h2 className="h4 mb-0" id="lessons-heading">
          Vožnje
        </h2>
        {isAuthenticated && (
          <Link className="btn btn-primary" to="lessons/new">
            Dodaj vožnju
          </Link>
        )}
      </div>

      {actionError && <Alert variant="danger">{actionError}</Alert>}

      <StatusView
        status={status}
        error={lookupsError ?? lessons.error}
        onRetry={() => {
          reloadLookups()
          dispatch(fetchLessons(candidate.id))
        }}
        isEmpty={lessons.items.length === 0}
        emptyMessage="Kandidat još nema zakazanih vožnji."
      >
        <p className="text-muted small">
          Zakazano: {summary.scheduled} · Održano: {summary.completed} ({formatDuration(summary.completedMinutes)}) ·
          Otkazano: {summary.cancelled}
        </p>
        <DataTable
          caption={`Vožnje kandidata ${candidate.fullName}`}
          columns={columns}
          rows={rows}
          sort={{ key: sort.sortKey, direction: sort.sortDir }}
          onSort={(key) => setSort(nextSortState(sort, key))}
        />
      </StatusView>

      <ConfirmDialog
        open={Boolean(confirmDelete.target)}
        title="Brisanje vožnje"
        confirmLabel="Obriši"
        busy={confirmDelete.busy}
        error={confirmDelete.error}
        onConfirm={confirmDelete.confirm}
        onCancel={confirmDelete.cancel}
      >
        Želite li obrisati vožnju
        {confirmDelete.target ? ` od ${formatDate(confirmDelete.target.date)} u ${confirmDelete.target.startTime}` : ''}?
      </ConfirmDialog>
    </section>
  )
}
