import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Input } from '../components/Input.jsx'
import { Button } from '../components/Button.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import { useToast } from '../context/ToastContext.jsx'
import { runValidators, validators } from '../utils/validation.js'

export default function Register() {
  const { register } = useAuth()
  const navigate = useNavigate()
  const toast = useToast()
  const [values, setValues] = useState({ name: '', email: '', password: '', confirm: '' })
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
      name: [validators.required, validators.minLength(2)],
      email: [validators.required, validators.email],
      password: [validators.required, validators.minLength(6)],
      confirm: [validators.required, validators.matches('password', 'Passwords')],
    })
    setErrors(errs)
    if (Object.keys(errs).length) return

    setSubmitting(true)
    try {
      const user = await register({ name: values.name, email: values.email, password: values.password })
      toast.success(`Welcome, ${user.name}! Your account is ready.`)
      navigate('/dashboard', { replace: true })
    } catch (err) {
      toast.error(err.normalizedMessage || 'Registration failed')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="auth-shell">
      <aside className="auth-aside">
        <div>
          <div className="brand"><span className="brand-mark">L</span><span>Ledger</span></div>
          <h1 className="mt-3">Create your Ledger.</h1>
          <p className="dim">Open a secure account in seconds — no paperwork, no friction.</p>
          <div className="feature-list">
            <div className="feature"><span className="dot" /><div><strong>Bank-grade security</strong><div className="dim" style={{fontSize:'.9rem'}}>Encrypted JWT sessions and immutable ledgers.</div></div></div>
            <div className="feature"><span className="dot" /><div><strong>Instant transfers</strong><div className="dim" style={{fontSize:'.9rem'}}>Move funds between accounts in real time.</div></div></div>
            <div className="feature"><span className="dot" /><div><strong>Always reconciled</strong><div className="dim" style={{fontSize:'.9rem'}}>Double-entry accounting under the hood.</div></div></div>
          </div>
        </div>
        <div className="dim" style={{ fontSize: '.85rem' }}>© {new Date().getFullYear()} Ledger.</div>
      </aside>

      <div className="auth-form-wrap">
        <div className="auth-card card">
          <h2>Create account</h2>
          <p className="dim">It only takes a minute.</p>
          <form onSubmit={onSubmit} noValidate>
            <Input label="Full name" name="name" placeholder="Jane Doe" value={values.name} onChange={onChange} error={errors.name} autoComplete="name" required />
            <Input label="Email" name="email" type="email" placeholder="you@example.com" value={values.email} onChange={onChange} error={errors.email} autoComplete="email" required />
            <Input label="Password" name="password" type="password" placeholder="At least 6 characters" value={values.password} onChange={onChange} error={errors.password} autoComplete="new-password" required />
            <Input label="Confirm password" name="confirm" type="password" placeholder="Repeat password" value={values.confirm} onChange={onChange} error={errors.confirm} autoComplete="new-password" required />
            <Button type="submit" variant="primary" block loading={submitting}>
              {submitting ? 'Creating account…' : 'Create account'}
            </Button>
          </form>
          <p className="dim mt-2" style={{ fontSize: '.9rem' }}>
            Already have an account? <Link to="/login">Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  )
}
