import { Link } from 'react-router-dom'
import { Card } from '../components/Card.jsx'
import { Button } from '../components/Button.jsx'
import { Badge } from '../components/Badge.jsx'
import { FullPageLoader } from '../components/Spinner.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import { useAccounts } from '../hooks/useAccounts.js'
import { formatCurrency, shortId, copyToClipboard } from '../utils/format.js'
import { useToast } from '../context/ToastContext.jsx'

export default function Dashboard() {
  const { user } = useAuth()
  const toast = useToast()
  const { accounts, totalBalance, loading, error, createAccount, reload } = useAccounts()

  if (loading) return <FullPageLoader label="Loading your dashboard…" />

  const greeting = (() => {
    const h = new Date().getHours()
    if (h < 12) return 'Good morning'
    if (h < 18) return 'Good afternoon'
    return 'Good evening'
  })()

  return (
    <section className="page">
      <div className="container">
        <div className="row-between mb-3">
          <div>
            <h1>{greeting}, {user?.name?.split(' ')[0] || 'there'} 👋</h1>
            <p className="dim">Here's a snapshot of your money today.</p>
          </div>
          <div className="row">
            <Button variant="ghost" onClick={reload}>Refresh</Button>
            <Button variant="primary" onClick={createAccount}>+ New account</Button>
          </div>
        </div>

        {error && (
          <Card className="mb-2" style={{ borderColor: 'rgba(239,68,68,0.4)' }}>
            <strong>Couldn't load data.</strong>
            <p className="dim" style={{ marginTop: 4 }}>{error}</p>
            <Button onClick={reload}>Retry</Button>
          </Card>
        )}

        <div className="grid grid-3 mb-3">
          <div className="hero-card" style={{ gridColumn: 'span 2' }}>
            <div className="row-between">
              <div>
                <div className="dim" style={{ fontSize: '.85rem' }}>Total Balance</div>
                <div className="hero-amount mt-1">{formatCurrency(totalBalance)}</div>
                <div className="dim mt-1" style={{ fontSize: '.85rem' }}>
                  Across {accounts.length} account{accounts.length === 1 ? '' : 's'}
                </div>
              </div>
              <Badge variant="success">Live</Badge>
            </div>
            <div className="row mt-3" style={{ flexWrap: 'wrap' }}>
              <Link to="/transfer" className="btn btn-primary">Send money</Link>
              <Link to="/accounts" className="btn btn-ghost">Manage accounts</Link>
            </div>
          </div>

          <Card>
            <h3>Quick stats</h3>
            <div className="row-between mt-2">
              <span className="dim">Active accounts</span>
              <strong>{accounts.filter(a => a.status === 'ACTIVE').length}</strong>
            </div>
            <div className="row-between mt-1">
              <span className="dim">Frozen</span>
              <strong>{accounts.filter(a => a.status === 'FROZEN').length}</strong>
            </div>
            <div className="row-between mt-1">
              <span className="dim">Closed</span>
              <strong>{accounts.filter(a => a.status === 'CLOSED').length}</strong>
            </div>
          </Card>
        </div>

        <div className="section-title">
          <h2>Your accounts</h2>
          <Link to="/accounts" className="nav-link">View all →</Link>
        </div>

        {accounts.length === 0 ? (
          <div className="empty">
            <p>You don't have any accounts yet.</p>
            <Button variant="primary" onClick={createAccount}>Create your first account</Button>
          </div>
        ) : (
          <div className="grid grid-3">
            {accounts.slice(0, 6).map((acc) => (
              <div key={acc._id} className="acct-card card-hover">
                <div className="row-between">
                  <span className="dim" style={{ fontSize: '.8rem' }}>{acc.currency || 'INR'} · Account</span>
                  <Badge variant={acc.status === 'ACTIVE' ? 'success' : acc.status === 'FROZEN' ? 'warning' : 'danger'}>
                    {acc.status}
                  </Badge>
                </div>
                <div className="acct-balance">{formatCurrency(acc.balance, acc.currency || 'INR')}</div>
                <div className="row-between mt-2">
                  <span className="acct-id mono" title={acc._id}>{shortId(acc._id, 8, 6)}</span>
                  <button
                    className="copy-btn"
                    onClick={async () => {
                      const ok = await copyToClipboard(acc._id)
                      ok ? toast.success('Account ID copied') : toast.error('Could not copy')
                    }}
                  >Copy ID</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
