import { useDispatch } from 'react-redux'
import { Link, useNavigate, useParams } from 'react-router-dom'
import StatusView from '../components/StatusView.jsx'
import CandidateForm from '../components/candidates/CandidateForm.jsx'
import { useCandidates } from '../hooks/useCandidates.js'
import { useDocumentTitle } from '../hooks/useDocumentTitle.js'
import { useLookups } from '../hooks/useLookups.js'
import { findById } from '../logic/candidates.js'
import { emptyCandidate, fromCandidate, toCandidatePayload } from '../logic/candidateForm.js'
import { todayIso } from '../logic/format.js'
import { combineStatuses } from '../logic/status.js'
import { saveCandidate } from '../store/candidatesSlice.js'

// Jedna stranica za dvije rute: /candidates/new (unos) i /candidates/:id/edit (uređivanje).
export default function CandidateFormPage() {
  const { id } = useParams()
  const isEdit = Boolean(id)
  useDocumentTitle(isEdit ? 'Uređivanje kandidata' : 'Novi kandidat')

  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { rows, status: candidatesStatus, error: candidatesError, reload: reloadCandidates } = useCandidates()
  const { categories, instructors, status: lookupsStatus, error: lookupsError, reload: reloadLookups } = useLookups()

  const status = combineStatuses(candidatesStatus, lookupsStatus)
  const candidate = isEdit ? findById(rows, id) : null

  // Greške poslužitelja (npr. dupli broj kandidata) vraćaju se obrascu i prikazuju uz polje.
  const handleSubmit = async (values) => {
    const saved = await dispatch(saveCandidate({ id: candidate?.id, data: toCandidatePayload(values) })).unwrap()
    navigate(`/candidates/${saved.id}`)
  }

  const retry = () => {
    reloadCandidates()
    reloadLookups()
  }

  return (
    <>
      <p>
        <Link to={isEdit ? `/candidates/${id}` : '/candidates'}>← Natrag</Link>
      </p>
      <h1 className="h3 mb-3">{isEdit ? 'Uređivanje kandidata' : 'Novi kandidat'}</h1>
      <StatusView
        status={status}
        error={candidatesError ?? lookupsError}
        onRetry={retry}
        isEmpty={isEdit && !candidate}
        emptyMessage="Kandidat s tom oznakom ne postoji."
      >
        <CandidateForm
          key={candidate?.id ?? 'new'}
          initialValues={candidate ? fromCandidate(candidate) : emptyCandidate(todayIso())}
          categories={categories}
          instructors={instructors}
          onSubmit={handleSubmit}
          cancelTo={isEdit ? `/candidates/${id}` : '/candidates'}
        />
      </StatusView>
    </>
  )
}
