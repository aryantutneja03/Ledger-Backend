import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Input } from '../components/Input.jsx'
import { Button } from '../components/Button.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import { useToast } from '../context/ToastContext.jsx'
import { runValidators, validators } from '../utils/validation.js'

export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const toast = useToast()
  const [values, setValues] = useState({ email: '', password: '' })
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)

  const onChange = (e) => {
    const { name, value } = e.target
    setValues((v) => ({ ...v, [name]: value }))
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }))
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    const errs = runValidators(values, {
      email: [validators.required, validators.email],
      password: [validators.required, validators.minLength(6)],
    })
    setErrors(errs)
    if (Object.keys(errs).length) return

    setSubmitting(true)
    try {
      const user = await login(values)
      toast.success(`Welcome back, ${user.name || user.email}`)
      const dest = location.state?.from?.pathname || '/dashboard'
      navigate(dest, { replace: true })
    } catch (err) {
      toast.error(err.normalizedMessage || 'Login failed')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="auth-shell">
      <aside className="auth-aside">
        <div>
          <div className="brand"><span className="brand-mark">L</span><span>Ledger</span></div>
          <h1 className="mt-3">Welcome back.</h1>
          <p className="dim">Sign in to manage your accounts, view balances and move money instantly.</p>
        </div>
        <div className="dim" style={{ fontSize: '.85rem' }}>
          © {new Date().getFullYear()} Ledger. Crafted with care.
        </div>
      </aside>

      <div className="auth-form-wrap">
        <div className="auth-card card">
          <h2>Sign in</h2>
          <p className="dim">Use your email and password to continue.</p>
          <form onSubmit={onSubmit} noValidate>
            <Input
              label="Email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              value={values.email}
              onChange={onChange}
              error={errors.email}
              required
            />
            <Input
              label="Password"
              name="password"
              type="password"
              autoComplete="current-password"
              placeholder="••••••••"
              value={values.password}
              onChange={onChange}
              error={errors.password}
              required
            />
            <Button type="submit" variant="primary" block loading={submitting}>
              {submitting ? 'Signing in…' : 'Sign in'}
            </Button>
          </form>
          <p className="dim mt-2" style={{ fontSize: '.9rem' }}>
            New here? <Link to="/register">Create an account</Link>
          </p>
        </div>
      </div>
    </div>
  )
}
