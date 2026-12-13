import { Navigate, useLocation } from 'react-router-dom'
import Alert from '../components/Alert.jsx'
import FormField from '../components/FormField.jsx'
import { useAuth } from '../hooks/useAuth.js'
import { useDocumentTitle } from '../hooks/useDocumentTitle.js'
import { useForm } from '../hooks/useForm.js'
import { validateLogin } from '../logic/validateLogin.js'

const INITIAL_VALUES = { email: '', password: '' }

export default function LoginPage() {
  useDocumentTitle('Prijava')
  const { isAuthenticated, sessionExpired, signIn } = useAuth()
  const location = useLocation()

  // Povratak na adresu koju je korisnik tražio prije preusmjeravanja na prijavu.
  const from = location.state?.from
  const target = from ? `${from.pathname}${from.search}${from.hash}` : '/candidates'

  const { field, formError, submitting, handleSubmit, formRef } = useForm({
    initialValues: INITIAL_VALUES,
    validate: validateLogin,
    onSubmit: signIn,
  })

  // Čim prijava uspije, isAuthenticated postaje true i korisnik se vraća na traženu adresu.
  if (isAuthenticated) return <Navigate to={target} replace />

  return (
    <div className="row justify-content-center">
      <div className="col-12 col-md-8 col-lg-5">
        <h1 className="h3 mb-3">Prijava</h1>
        {sessionExpired && <Alert variant="warning">Prijava je istekla. Prijavite se ponovno.</Alert>}
        <form ref={formRef} onSubmit={handleSubmit} noValidate className="card card-body d-grid gap-3">
          {formError && <Alert variant="danger">{formError}</Alert>}
          <FormField label="Adresa e-pošte" type="email" autoComplete="email" required {...field('email')} />
          <FormField label="Lozinka" type="password" autoComplete="current-password" required {...field('password')} />
          <button type="submit" className="btn btn-primary" disabled={submitting} aria-busy={submitting}>
            {submitting ? 'Prijava…' : 'Prijavi se'}
          </button>
        </form>
      </div>
    </div>
  )
}
