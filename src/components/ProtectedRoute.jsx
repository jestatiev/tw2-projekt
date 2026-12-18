import { Navigate, Outlet, useLocation, useOutletContext } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth.js'

// Neprijavljeni korisnik šalje se na prijavu; tražena adresa pamti se u state.from
// pa ga LoginPage nakon prijave vraća na nju.
// Kontekst roditeljskog Outleta (npr. kandidat) prosljeđuje se dalje djeci.
export default function ProtectedRoute() {
  const { isAuthenticated } = useAuth()
  const location = useLocation()
  const context = useOutletContext()

  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location }} />
  }
  return <Outlet context={context} />
}