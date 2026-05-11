import axios from 'axios'

const baseURL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api'

export const api = axios.create({
  baseURL,
  withCredentials: true,
  timeout: 15000,
})

const TOKEN_KEY = 'ledger_token'

export const tokenStore = {
  get: () => localStorage.getItem(TOKEN_KEY),
  set: (t) => localStorage.setItem(TOKEN_KEY, t),
  clear: () => localStorage.removeItem(TOKEN_KEY),
}

api.interceptors.request.use((config) => {
  const token = tokenStore.get()
  if (token) {
    config.headers = config.headers || {}
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// Normalize errors
api.interceptors.response.use(
  (res) => res,
  (err) => {
    const message =
      err?.response?.data?.message ||
      err?.message ||
      'Something went wrong. Please try again.'
    err.normalizedMessage = message
    return Promise.reject(err)
  }
)

// ----- Auth -----
export const AuthAPI = {
  register: (payload) => api.post('/auth/register', payload),
  login: (payload) => api.post('/auth/login', payload),
  logout: () => api.post('/auth/logout'),
}

// ----- Accounts -----
export const AccountsAPI = {
  list: () => api.get('/accounts'),
  create: () => api.post('/accounts'),
  balance: (id) => api.get(`/accounts/balance/${id}`),
}

// ----- Transactions -----
export const TransactionsAPI = {
  transfer: (payload) => api.post('/transactions', payload),
}
