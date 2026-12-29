import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 4500,
  headers: {
    'Content-Type': 'application/json',
  },
})

api.interceptors.request.use((config) => {
  try {
    const token = window.localStorage.getItem('ss_token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
  } catch {
    // Ignore storage issues
  }
  return config
})

export function isNetworkError(err) {
  return !err?.response || err.code === 'ECONNABORTED' || err.code === 'ERR_NETWORK'
}

export default api
