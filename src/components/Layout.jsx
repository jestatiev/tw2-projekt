import { Outlet, useLocation } from 'react-router-dom'
import Navbar from './Navbar.jsx'

// Zajednički raspored svih ruta: navigacija, glavni sadržaj i podnožje.
export default function Layout() {

  return (
    <>
      <a className="visually-hidden-focusable" href="#main">
        Preskoči na sadržaj
      </a>
      <Navbar />
      <main id="main" className="container py-4">
        <Outlet />
      </main>
      <footer className="container py-3 text-muted small">Tehnologije weba 2 · Autoškola</footer>
    </>
  )
}
