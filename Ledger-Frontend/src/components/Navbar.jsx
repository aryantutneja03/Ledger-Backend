import { useState } from 'react'
import { NavLink, Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import { useToast } from '../context/ToastContext.jsx'

export function Navbar() {
  const { user, isAuthenticated, logout } = useAuth()
  const navigate = useNavigate()
  const toast = useToast()
  const [open, setOpen] = useState(false)

  const handleLogout = async () => {
    await logout()
    toast.success('Signed out')
    navigate('/login')
  }

  const initials = (user?.name || user?.email || 'U')
    .split(/\s+/)
    .map((s) => s[0])
    .filter(Boolean)
    .slice(0, 2)
    .join('')
    .toUpperCase()

  return (
    <header className="navbar">
      <div className="container navbar-inner" style={{ position: 'relative' }}>
        <Link to={isAuthenticated ? '/dashboard' : '/'} className="brand">
          <span className="brand-mark">L</span>
          <span>Ledger</span>
        </Link>

        {isAuthenticated && (
          <button className="menu-btn" onClick={() => setOpen((v) => !v)} aria-label="Toggle navigation">
            ☰
          </button>
        )}

        {isAuthenticated ? (
          <nav className={`nav-links ${open ? '' : ''}`} onClick={() => setOpen(false)}>
            <NavLink to="/dashboard" className={({ isActive }) => 'nav-link' + (isActive ? ' active' : '')}>Dashboard</NavLink>
            <NavLink to="/accounts" className={({ isActive }) => 'nav-link' + (isActive ? ' active' : '')}>Accounts</NavLink>
            <NavLink to="/transfer" className={({ isActive }) => 'nav-link' + (isActive ? ' active' : '')}>Transfer</NavLink>
            <span className="user-pill" title={user?.email}>
              <span className="avatar">{initials}</span>
              <span className="name">{user?.name || user?.email}</span>
            </span>
            <button className="btn btn-ghost" onClick={handleLogout}>Logout</button>
          </nav>
        ) : (
          <nav className="nav-links">
            <NavLink to="/login" className="nav-link">Sign in</NavLink>
            <Link to="/register" className="btn btn-primary">Get started</Link>
          </nav>
        )}
      </div>
    </header>
  )
}
