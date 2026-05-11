import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import { AuthAPI, tokenStore } from '../api/client.js'

const AuthContext = createContext(null)

const USER_KEY = 'ledger_user'

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const raw = localStorage.getItem(USER_KEY)
      return raw ? JSON.parse(raw) : null
    } catch {
      return null
    }
  })
  const [bootstrapping, setBootstrapping] = useState(false)

  useEffect(() => {
    // Token + user are persisted in localStorage. Nothing remote to verify here
    // since the backend has no /me endpoint. Mark bootstrap done.
    setBootstrapping(false)
  }, [])

  const persist = (u, token) => {
    if (u) localStorage.setItem(USER_KEY, JSON.stringify(u))
    else localStorage.removeItem(USER_KEY)
    if (token) tokenStore.set(token)
  }

  const login = useCallback(async ({ email, password }) => {
    const { data } = await AuthAPI.login({ email, password })
    persist(data.user, data.token)
    setUser(data.user)
    return data.user
  }, [])

  const register = useCallback(async ({ name, email, password }) => {
    const { data } = await AuthAPI.register({ name, email, password })
    persist(data.user, data.token)
    setUser(data.user)
    return data.user
  }, [])

  const logout = useCallback(async () => {
    try {
      await AuthAPI.logout()
    } catch {
      /* even if it fails server-side, clear locally */
    }
    tokenStore.clear()
    localStorage.removeItem(USER_KEY)
    setUser(null)
  }, [])

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, bootstrapping, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider')
  return ctx
}
