import { Link } from 'react-router-dom'
import { Card } from '../components/Card.jsx'

export default function Landing() {
  return (
    <section className="page">
      <div className="container">
        <div className="grid grid-2" style={{ alignItems: 'center', gap: '2rem' }}>
          <div>
            <span className="badge badge-muted mb-2">Modern Banking · Built for speed</span>
            <h1 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', lineHeight: 1.1 }}>
              Move money with <span style={{
                background: 'var(--gradient)', WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent'
              }}>confidence.</span>
            </h1>
            <p className="dim mt-2 mb-3" style={{ fontSize: '1.05rem', maxWidth: 520 }}>
              A clean, secure banking workspace to manage accounts, balances and transfers with
              an immutable ledger and idempotent transactions.
            </p>
            <div className="row" style={{ flexWrap: 'wrap' }}>
              <Link to="/register" className="btn btn-primary">Create your account</Link>
              <Link to="/login" className="btn btn-ghost">I already have an account</Link>
            </div>

            <div className="feature-list" style={{ marginTop: '2rem', maxWidth: 560 }}>
              <div className="feature"><span className="dot" /><div><strong>Immutable ledger.</strong><div className="dim" style={{ fontSize: '.9rem' }}>Every debit and credit is recorded permanently for audit-grade traceability.</div></div></div>
              <div className="feature"><span className="dot" /><div><strong>Idempotent transfers.</strong><div className="dim" style={{ fontSize: '.9rem' }}>Retry safely without ever processing a payment twice.</div></div></div>
              <div className="feature"><span className="dot" /><div><strong>Encrypted sessions.</strong><div className="dim" style={{ fontSize: '.9rem' }}>JWT-based auth with token blacklisting on logout.</div></div></div>
            </div>
          </div>

          <Card className="card-hover">
            <div className="hero-card">
              <div className="row-between">
                <div>
                  <div className="dim" style={{ fontSize: '.85rem' }}>Total Balance</div>
                  <div className="hero-amount mt-1">₹ 1,24,580.00</div>
                </div>
                <span className="badge badge-success">Live</span>
              </div>
              <div className="grid grid-2 mt-3">
                <div className="acct-card">
                  <div className="dim" style={{ fontSize: '.8rem' }}>Primary</div>
                  <div className="acct-balance">₹ 92,300</div>
                </div>
                <div className="acct-card">
                  <div className="dim" style={{ fontSize: '.8rem' }}>Savings</div>
                  <div className="acct-balance">₹ 32,280</div>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  )
}
