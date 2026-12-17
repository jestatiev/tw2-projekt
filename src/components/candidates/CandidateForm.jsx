import { Link } from 'react-router-dom'
import Alert from '../Alert.jsx'
import FormField from '../FormField.jsx'
import { useForm } from '../../hooks/useForm.js'
import { todayIso } from '../../logic/format.js'
import { validateCandidate } from '../../logic/validateCandidate.js'

// Isti obrazac služi za unos i uređivanje: razlikuje ih samo početno stanje i odredište.
const validate = (values) => validateCandidate(values, todayIso())

export default function CandidateForm({ initialValues, categories, instructors, onSubmit, cancelTo }) {
  const { field, formError, submitting, handleSubmit, formRef } = useForm({ initialValues, validate, onSubmit })

  return (
    <form ref={formRef} onSubmit={handleSubmit} noValidate className="card card-body">
      {formError && <Alert variant="danger">{formError}</Alert>}
      <div className="row g-3">
        <div className="col-12 col-md-6">
          <FormField label="Ime" required autoComplete="given-name" {...field('firstName')} />
        </div>
        <div className="col-12 col-md-6">
          <FormField label="Prezime" required autoComplete="family-name" {...field('lastName')} />
        </div>
        <div className="col-12 col-md-6">
          <FormField label="Broj kandidata" required hint="Oblik AK-2026-001" {...field('candidateNumber')} />
        </div>
        <div className="col-12 col-md-6">
          <FormField as="select" label="Kategorija" required {...field('categoryId')}>
            <option value="">Odaberite kategoriju</option>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.code} – {category.name}
              </option>
            ))}
          </FormField>
        </div>
        <div className="col-12 col-md-6">
          <FormField as="select" label="Instruktor" {...field('instructorId')}>
            <option value="">Nije dodijeljen</option>
            {instructors.map((instructor) => (
              <option key={instructor.id} value={instructor.id}>
                {instructor.firstName} {instructor.lastName}
              </option>
            ))}
          </FormField>
        </div>
        <div className="col-12 col-md-6">
          <FormField label="Datum rođenja" type="date" required hint="Najmanje 16 godina" {...field('dateOfBirth')} />
        </div>
        <div className="col-12 col-md-6">
          <FormField label="Datum upisa" type="date" required {...field('enrolledAt')} />
        </div>
        <div className="col-12 col-md-6">
          <FormField label="Adresa e-pošte" type="email" autoComplete="email" {...field('email')} />
        </div>
        <div className="col-12 col-md-6">
          <FormField label="Telefon" type="tel" autoComplete="tel" hint="Npr. +385 91 234 5678" {...field('phone')} />
        </div>
        <div className="col-12">
          <FormField label="Položen ispit iz propisa" type="checkbox" {...field('theoryPassed')} />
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
