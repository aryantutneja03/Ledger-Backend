import { useMemo, useState } from 'react'
import { v4 as uuidv4 } from 'uuid'
import { Card } from '../components/Card.jsx'
import { Button } from '../components/Button.jsx'
import { Input } from '../components/Input.jsx'
import { FullPageLoader } from '../components/Spinner.jsx'
import { useAccounts } from '../hooks/useAccounts.js'
import { useToast } from '../context/ToastContext.jsx'
import { TransactionsAPI } from '../api/client.js'
import { formatCurrency, shortId } from '../utils/format.js'
import { runValidators, validators } from '../utils/validation.js'

export default function Transfer() {
  const { accounts, loading, reload } = useAccounts()
  const toast = useToast()

  const [values, setValues] = useState({ fromAccount: '', toAccount: '', amount: '' })
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [lastReceipt, setLastReceipt] = useState(null)

  const fromBalance = useMemo(() => {
    const acc = accounts.find(a => a._id === values.fromAccount)
    return acc?.balance ?? null
  }, [accounts, values.fromAccount])

  const onChange = (e) => {
    const { name, value } = e.target
    setValues((v) => ({ ...v, [name]: value }))
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }))
  }

  const validate = () => {
    const errs = runValidators(values, {
      fromAccount: [validators.required],
      toAccount: [validators.required],
      amount: [validators.required, validators.positiveNumber],
    })
    if (!errs.toAccount && values.toAccount === values.fromAccount) {
      errs.toAccount = 'Sender and receiver accounts must be different'
    }
    if (!errs.amount && fromBalance != null && Number(values.amount) > Number(fromBalance)) {
      errs.amount = `Insufficient balance (available ${formatCurrency(fromBalance)})`
    }
    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    if (!validate()) return

    setSubmitting(true)
    try {
      const payload = {
        fromAccount: values.fromAccount,
        toAccount: values.toAccount,
        amount: Number(values.amount),
        idempotencyKey: uuidv4(),
      }
      const { data } = await TransactionsAPI.transfer(payload)
      toast.success(data.message || 'Transfer completed')
      setLastReceipt({ ...payload, transaction: data.transaction })
      setValues({ fromAccount: '', toAccount: '', amount: '' })
      reload()
    } catch (err) {
      toast.error(err.normalizedMessage || 'Transfer failed')
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) return <FullPageLoader label="Preparing transfer…" />

  return (
    <section className="page">
      <div className="container">
        <div className="mb-3">
          <h1>Send money</h1>
          <p className="dim">Move funds between accounts instantly. Every transfer is idempotent and recorded in the ledger.</p>
        </div>

        <div className="grid grid-2">
          <Card>
            <h3>Transfer details</h3>
            <form onSubmit={onSubmit} noValidate>
              <div className="form-group">
                <label className="label" htmlFor="fromAccount">From account</label>
                <select
                  id="fromAccount"
                  name="fromAccount"
                  className={`input ${errors.fromAccount ? 'error' : ''}`}
                  value={values.fromAccount}
                  onChange={onChange}
                >
                  <option value="">— Select source account —</option>
                  {accounts.map((a) => (
                    <option key={a._id} value={a._id}>
                      {shortId(a._id, 8, 6)} · {formatCurrency(a.balance, a.currency || 'INR')} · {a.status}
                    </option>
                  ))}
                </select>
                {errors.fromAccount && <span className="error-text">{errors.fromAccount}</span>}
                {fromBalance != null && !errors.fromAccount && (
                  <span className="dim" style={{ fontSize: '.78rem' }}>
                    Available balance: {formatCurrency(fromBalance)}
                  </span>
                )}
              </div>

              <div className="form-group">
                <label className="label" htmlFor="toAccount">To account (paste recipient ID)</label>
                <input
                  id="toAccount"
                  name="toAccount"
                  className={`input mono ${errors.toAccount ? 'error' : ''}`}
                  placeholder="e.g. 6711a3f0c4..."
                  value={values.toAccount}
                  onChange={onChange}
                  autoComplete="off"
                />
                {errors.toAccount && <span className="error-text">{errors.toAccount}</span>}
              </div>

              <Input
                label="Amount"
                name="amount"
                type="number"
                inputMode="decimal"
                min="0"
                step="0.01"
                placeholder="0.00"
                value={values.amount}
                onChange={onChange}
                error={errors.amount}
              />

              <div className="row mt-2">
                <Button type="submit" variant="primary" loading={submitting}>
                  {submitting ? 'Sending…' : 'Send transfer'}
                </Button>
                <Button type="button" variant="ghost" onClick={() => setValues({ fromAccount: '', toAccount: '', amount: '' })}>
                  Reset
                </Button>
              </div>
            </form>
          </Card>

          <Card>
            <h3>Transfer summary</h3>
            {values.fromAccount || values.toAccount || values.amount ? (
              <>
                <div className="row-between mt-2">
                  <span className="dim">From</span>
                  <span className="mono">{values.fromAccount ? shortId(values.fromAccount, 8, 6) : '—'}</span>
                </div>
                <div className="row-between mt-1">
                  <span className="dim">To</span>
                  <span className="mono">{values.toAccount ? shortId(values.toAccount, 8, 6) : '—'}</span>
                </div>
                <div className="row-between mt-1">
                  <span className="dim">Amount</span>
                  <strong>{values.amount ? formatCurrency(Number(values.amount)) : '—'}</strong>
                </div>
              </>
            ) : (
              <p className="dim">Fill in the form to see a live summary here.</p>
            )}

            {lastReceipt && (
              <div className="mt-3" style={{ borderTop: '1px solid var(--border)', paddingTop: '1rem' }}>
                <h3>Last receipt</h3>
                <div className="row-between mt-1">
                  <span className="dim">Transaction</span>
                  <span className="mono">{shortId(lastReceipt.transaction?._id, 8, 6)}</span>
                </div>
                <div className="row-between mt-1">
                  <span className="dim">Status</span>
                  <span className="badge badge-success">{lastReceipt.transaction?.status || 'COMPLETED'}</span>
                </div>
                <div className="row-between mt-1">
                  <span className="dim">Amount</span>
                  <strong>{formatCurrency(lastReceipt.amount)}</strong>
                </div>
              </div>
            )}
          </Card>
        </div>
      </div>
    </section>
  )
}
