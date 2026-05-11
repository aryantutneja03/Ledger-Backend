import { Card } from '../components/Card.jsx'
import { Button } from '../components/Button.jsx'
import { Badge } from '../components/Badge.jsx'
import { FullPageLoader } from '../components/Spinner.jsx'
import { useAccounts } from '../hooks/useAccounts.js'
import { formatCurrency, shortId, copyToClipboard } from '../utils/format.js'
import { useToast } from '../context/ToastContext.jsx'

export default function Accounts() {
  const { accounts, loading, error, createAccount, reload } = useAccounts()
  const toast = useToast()

  if (loading) return <FullPageLoader label="Loading accounts…" />

  return (
    <section className="page">
      <div className="container">
        <div className="row-between mb-3">
          <div>
            <h1>Accounts</h1>
            <p className="dim">All your accounts in one place.</p>
          </div>
          <div className="row">
            <Button variant="ghost" onClick={reload}>Refresh</Button>
            <Button variant="primary" onClick={createAccount}>+ New account</Button>
          </div>
        </div>

        {error && (
          <Card className="mb-2">
            <strong>Couldn't load accounts.</strong>
            <p className="dim" style={{ marginTop: 4 }}>{error}</p>
            <Button onClick={reload}>Retry</Button>
          </Card>
        )}

        {accounts.length === 0 ? (
          <div className="empty">
            <p>No accounts yet. Create one to start tracking balances.</p>
            <Button variant="primary" onClick={createAccount}>Create account</Button>
          </div>
        ) : (
          <div className="grid grid-3">
            {accounts.map((acc) => (
              <Card key={acc._id} className="card-hover">
                <div className="row-between">
                  <strong>{acc.currency || 'INR'} Account</strong>
                  <Badge variant={acc.status === 'ACTIVE' ? 'success' : acc.status === 'FROZEN' ? 'warning' : 'danger'}>
                    {acc.status}
                  </Badge>
                </div>
                <div className="acct-balance mt-2">{formatCurrency(acc.balance, acc.currency || 'INR')}</div>
                <div className="dim mt-1" style={{ fontSize: '.8rem' }}>
                  Opened {new Date(acc.createdAt).toLocaleDateString()}
                </div>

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
              </Card>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
