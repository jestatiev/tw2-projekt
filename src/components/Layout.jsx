import { useEffect, useRef } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Navbar from './Navbar.jsx'

// Zajednički raspored svih ruta: navigacija, glavni sadržaj i podnožje.
export default function Layout() {
  const mainRef = useRef(null)
  const { pathname } = useLocation()

  // Nakon promjene rute fokus ide na glavni sadržaj, pa korisnik tipkovnice ne ostaje u navigaciji.
  useEffect(() => {
    mainRef.current?.focus()
  }, [pathname])

  return (
    <>
      <a className="visually-hidden-focusable" href="#main">
        Preskoči na sadržaj
      </a>
      <Navbar />
      <main id="main" ref={mainRef} tabIndex={-1} className="container py-4">
        <Outlet />
      </main>
      <footer className="container py-3 text-muted small">Tehnologije weba 2 · Autoškola</footer>
    </>
  )
}
