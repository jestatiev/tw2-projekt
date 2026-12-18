import { Link, Outlet, useParams } from 'react-router-dom'
import StatusView from '../components/StatusView.jsx'
import { useAuth } from '../hooks/useAuth.js'
import { useCandidates } from '../hooks/useCandidates.js'
import { useDocumentTitle } from '../hooks/useDocumentTitle.js'
import { useLookups } from '../hooks/useLookups.js'
import { formatDate } from '../logic/format.js'
import { findById } from '../logic/candidates.js'
import { combineStatuses } from '../logic/status.js'

const Detail = ({ label, children }) => (
  <div className="col-12 col-sm-6 col-lg-4">
    <dt className="small text-muted">{label}</dt>
    <dd className="mb-0">{children || '—'}</dd>
  </div>
)

// Detalj kandidata. Ugniježđene rute (vožnje, obrazac za vožnju) prikazuju se u <Outlet />.
export default function CandidateDetailPage() {
  const { id } = useParams()
  const { rows, status: candidatesStatus, error: candidatesError, reload: reloadCandidates } = useCandidates()
  const { status: lookupsStatus, error: lookupsError, reload: reloadLookups } = useLookups()
  const { isAuthenticated } = useAuth()

  const candidate = findById(rows, id)
  const status = combineStatuses(candidatesStatus, lookupsStatus)
  useDocumentTitle(candidate ? candidate.fullName : 'Kandidat')

  const retry = () => {
    reloadCandidates()
    reloadLookups()
  }

  return (
    <>
      <p>
        <Link to="/candidates">← Svi kandidati</Link>
      </p>
      <StatusView
        status={status}
        error={candidatesError ?? lookupsError}
        onRetry={retry}
        isEmpty={!candidate}
        emptyMessage="Kandidat s tom oznakom ne postoji."
      >
        {candidate && (
          <>
            <section className="card card-body mb-4" aria-labelledby="candidate-heading">
              <div className="d-flex flex-wrap justify-content-between align-items-start gap-2 mb-3">
                <div>
                  <h1 className="h3 mb-1" id="candidate-heading">
                    {candidate.fullName}
                  </h1>
                  <span className="text-muted">{candidate.candidateNumber}</span>
                </div>
                {isAuthenticated && (
                  <Link className="btn btn-outline-secondary" to={`/candidates/${candidate.id}/edit`}>
                    Uredi kandidata
                  </Link>
                )}
              </div>
              <dl className="row gy-3 mb-0">
                <Detail label="Kategorija">
                  {candidate.categoryCode} – {candidate.categoryName}
                </Detail>
                <Detail label="Instruktor">{candidate.instructorName}</Detail>
                <Detail label="Datum rođenja">{formatDate(candidate.dateOfBirth)}</Detail>
                <Detail label="Datum upisa">{formatDate(candidate.enrolledAt)}</Detail>
                <Detail label="E-pošta">{candidate.email}</Detail>
                <Detail label="Telefon">{candidate.phone}</Detail>
                <Detail label="Ispit iz propisa">{candidate.theoryPassed ? 'Položen' : 'Nije položen'}</Detail>
              </dl>
            </section>
            <Outlet context={{ candidate }} />
          </>
        )}
      </StatusView>
    </>
  )
}
