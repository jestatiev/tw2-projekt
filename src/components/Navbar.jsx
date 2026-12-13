import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth.js'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { user, isAuthenticated, signOut } = useAuth()
  const navigate = useNavigate()

  const close = () => setOpen(false)
  const handleSignOut = () => {
    close()
    signOut()
    navigate('/candidates')
  }

  return (
    <nav className="navbar navbar-expand-md navbar-dark bg-dark">
      <div className="container">
        <Link className="navbar-brand" to="/candidates" onClick={close}>
          Autoškola
        </Link>
        <button
          type="button"
          className="navbar-toggler"
          aria-controls="main-nav"
          aria-expanded={open}
          aria-label="Prikaži ili sakrij izbornik"
          onClick={() => setOpen((current) => !current)}
        >
          <span className="navbar-toggler-icon" />
        </button>
        <div id="main-nav" className={`navbar-collapse collapse${open ? ' show' : ''}`}>
          <ul className="navbar-nav me-auto">
            <li className="nav-item">
              <NavLink className="nav-link" to="/candidates" onClick={close}>
                Kandidati
              </NavLink>
            </li>
          </ul>
          <div className="d-flex align-items-center gap-2">
            {isAuthenticated ? (
              <>
                <span className="navbar-text">{user?.name}</span>
                <button type="button" className="btn btn-outline-light btn-sm" onClick={handleSignOut}>
                  Odjava
                </button>
              </>
            ) : (
              <NavLink className="btn btn-outline-light btn-sm" to="/login" onClick={close}>
                Prijava
              </NavLink>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}
