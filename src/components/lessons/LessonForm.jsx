import { useCallback } from 'react'
import { Link } from 'react-router-dom'
import Alert from '../Alert.jsx'
import FormField from '../FormField.jsx'
import { useForm } from '../../hooks/useForm.js'
import { todayIso } from '../../logic/format.js'
import { LESSON_STATUS_LABELS, allowedStatuses } from '../../logic/lessons.js'
import { validateLesson } from '../../logic/validateLesson.js'

export default function LessonForm({ initialValues, instructors, isNew, onSubmit, cancelTo }) {
  const validate = useCallback((values) => validateLesson(values, { isNew, today: todayIso() }), [isNew])
  const { field, formError, submitting, handleSubmit, formRef } = useForm({ initialValues, validate, onSubmit })

  return (
    <form ref={formRef} onSubmit={handleSubmit} noValidate className="card card-body">
      {formError && <Alert variant="danger">{formError}</Alert>}
      <div className="row g-3">
        <div className="col-12 col-md-6">
          <FormField as="select" label="Instruktor" required {...field('instructorId')}>
            <option value="">Odaberite instruktora</option>
            {instructors.map((instructor) => (
              <option key={instructor.id} value={instructor.id}>
                {instructor.firstName} {instructor.lastName}
              </option>
            ))}
          </FormField>
        </div>
        <div className="col-12 col-md-6">
          <FormField as="select" label="Trajanje" required {...field('durationMinutes')}>
            <option value="45">45 minuta</option>
            <option value="90">90 minuta</option>
          </FormField>
        </div>
        <div className="col-12 col-md-6">
          <FormField label="Datum" type="date" required min={isNew ? todayIso() : undefined} {...field('date')} />
        </div>
        <div className="col-12 col-md-6">
          <FormField label="Vrijeme početka" type="time" required hint="Između 7 i 20 sati" {...field('startTime')} />
        </div>
        {!isNew && (
          <div className="col-12 col-md-6">
            <FormField as="select" label="Status" {...field('status')}>
              {allowedStatuses(initialValues.status).map((status) => (
                <option key={status} value={status}>
                  {LESSON_STATUS_LABELS[status]}
                </option>
              ))}
            </FormField>
          </div>
        )}
        <div className="col-12">
          <FormField as="textarea" rows={3} label="Napomena" hint="Najviše 300 znakova" {...field('note')} />
        </div>
      </div>
      <div className="d-flex gap-2 mt-4">
        <button type="submit" className="btn btn-primary" disabled={submitting} aria-busy={submitting}>
          {submitting ? 'Spremanje…' : 'Spremi'}
        </button>
        <Link to={cancelTo} className="btn btn-outline-secondary">
          Odustani
        </Link>
      </div>
    </form>
  )
}
