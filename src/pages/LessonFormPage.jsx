import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate, useOutletContext, useParams } from 'react-router-dom'
import StatusView from '../components/StatusView.jsx'
import LessonForm from '../components/lessons/LessonForm.jsx'
import { useDocumentTitle } from '../hooks/useDocumentTitle.js'
import { useLookups } from '../hooks/useLookups.js'
import { findById } from '../logic/candidates.js'
import { emptyLesson, fromLesson, toLessonPayload } from '../logic/lessonForm.js'
import { STATUS, combineStatuses } from '../logic/status.js'
import { fetchLessons, saveLesson } from '../store/lessonsSlice.js'
import { selectLessonsState } from '../store/selectors.js'

// Ugniježđena ruta unutar detalja kandidata: kandidat dolazi preko <Outlet context>.
export default function LessonFormPage() {
  const { candidate } = useOutletContext()
  const { lessonId } = useParams()
  const isNew = !lessonId
  useDocumentTitle(isNew ? 'Nova vožnja' : 'Uređivanje vožnje')

  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { instructors, status: lookupsStatus, error: lookupsError, reload: reloadLookups } = useLookups()
  const lessons = useSelector(selectLessonsState)

  // Pri uređivanju vožnja se traži među vožnjama kandidata (ako još nisu učitane, dohvaćaju se).
  useEffect(() => {
    if (!isNew) dispatch(fetchLessons(candidate.id))
  }, [dispatch, isNew, candidate.id])

  const lessonsStatus = isNew
    ? STATUS.SUCCEEDED
    : lessons.candidateId === candidate.id
      ? lessons.status
      : STATUS.LOADING
  const lesson = isNew ? null : findById(lessons.items, lessonId)
  const status = combineStatuses(lookupsStatus, lessonsStatus)

  // Preklapanje termina vraća poslužitelj uz polje startTime i prikazuje se uz to polje.
  const handleSubmit = async (values) => {
    await dispatch(
      saveLesson({ candidateId: candidate.id, id: lesson?.id, data: toLessonPayload(values, candidate.id) }),
    ).unwrap()
    navigate(`/candidates/${candidate.id}`)
  }

  return (
    <section aria-labelledby="lesson-form-heading">
      <h2 className="h4 mb-3" id="lesson-form-heading">
        {isNew ? 'Nova vožnja' : 'Uređivanje vožnje'}
      </h2>
      <StatusView
        status={status}
        error={lookupsError ?? lessons.error}
        onRetry={reloadLookups}
        isEmpty={!isNew && !lesson}
        emptyMessage="Vožnja s tom oznakom ne postoji."
      >
        <LessonForm
          key={lesson?.id ?? 'new'}
          initialValues={lesson ? fromLesson(lesson) : emptyLesson(candidate.instructorId)}
          instructors={instructors}
          isNew={isNew}
          onSubmit={handleSubmit}
          cancelTo={`/candidates/${candidate.id}`}
        />
      </StatusView>
    </section>
  )
}
