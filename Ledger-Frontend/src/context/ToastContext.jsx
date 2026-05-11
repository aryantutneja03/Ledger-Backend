import { createContext, useCallback, useContext, useState } from 'react'

const ToastContext = createContext(null)

let id = 0

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])

  const remove = useCallback((tid) => {
    setToasts((arr) => arr.filter((t) => t.id !== tid))
  }, [])

  const push = useCallback((message, type = 'info', timeout = 4000) => {
    const tid = ++id
    setToasts((arr) => [...arr, { id: tid, message, type }])
    if (timeout) setTimeout(() => remove(tid), timeout)
  }, [remove])

  const api = {
    info: (m, t) => push(m, 'info', t),
    success: (m, t) => push(m, 'success', t),
    error: (m, t) => push(m, 'error', t),
  }

  return (
    <ToastContext.Provider value={api}>
      {children}
      <div className="toast-stack" role="region" aria-label="Notifications">
        {toasts.map((t) => (
          <div key={t.id} className={`toast ${t.type}`} role="status">
            <span className="ic" />
            <div className="body">{t.message}</div>
            <button className="close" aria-label="Dismiss" onClick={() => remove(t.id)}>×</button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  )
}

export function useToast() {
  const ctx = useContext(ToastContext)
  if (!ctx) throw new Error('useToast must be used inside ToastProvider')
  return ctx
}
