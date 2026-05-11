import { useCallback, useEffect, useState } from 'react'
import { AccountsAPI } from '../api/client.js'
import { useToast } from '../context/ToastContext.jsx'

/**
 * Loads all accounts and their balances. Returns:
 *  - accounts: [{ ...account, balance }]
 *  - totalBalance
 *  - loading, error, reload(), createAccount()
 */
export function useAccounts() {
  const toast = useToast()
  const [accounts, setAccounts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const load = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const { data } = await AccountsAPI.list()
      const list = data.accounts || []
      const withBalances = await Promise.all(
        list.map(async (a) => {
          try {
            const { data: b } = await AccountsAPI.balance(a._id)
            return { ...a, balance: b.balance ?? 0 }
          } catch {
            return { ...a, balance: 0 }
          }
        })
      )
      setAccounts(withBalances)
    } catch (err) {
      setError(err.normalizedMessage || 'Failed to load accounts')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { load() }, [load])

  const createAccount = useCallback(async () => {
    try {
      await AccountsAPI.create()
      toast.success('New account created')
      await load()
    } catch (err) {
      toast.error(err.normalizedMessage || 'Could not create account')
    }
  }, [load, toast])

  const totalBalance = accounts.reduce((s, a) => s + (Number(a.balance) || 0), 0)

  return { accounts, totalBalance, loading, error, reload: load, createAccount }
}
