import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import api, { isNetworkError } from '../services/api'
import {
  STORAGE_KEYS,
  ensureSeeded,
  readStorage,
  sanitizeUser,
  writeStorage,
} from '../services/storageService'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => readStorage(STORAGE_KEYS.currentUser, null))
  const [usersList, setUsersList] = useState(() => {
    ensureSeeded()
    return readStorage(STORAGE_KEYS.users, []).map(sanitizeUser)
  })
  const [loading, setLoading] = useState(false)
  const [apiMode, setApiMode] = useState('demo') // 'live' | 'demo'

  useEffect(() => {
    ensureSeeded()
    // Silently probe backend health once on mount to detect live MongoDB API
    let active = true
    api.get('/health')
      .then(() => {
        if (active) setApiMode('live')
      })
      .catch(() => {
        if (active) setApiMode('demo')
      })
    return () => { active = false }
  }, [])

  const persistSession = (userData, token) => {
    const safe = sanitizeUser(userData)
    setUser(safe)
    writeStorage(STORAGE_KEYS.currentUser, safe)
    if (token) window.localStorage.setItem(STORAGE_KEYS.token, token)
  }

  const refreshUsers = useCallback(async () => {
    if (apiMode === 'live') {
      try {
        const { data } = await api.get('/admin/users')
        setUsersList(data.users || [])
        return
      } catch (err) {
        if (!isNetworkError(err)) throw err
      }
    }
    setUsersList(readStorage(STORAGE_KEYS.users, []).map(sanitizeUser))
  }, [apiMode])

  const login = async (email, password) => {
    setLoading(true)
    try {
      const { data } = await api.post('/auth/login', { email, password })
      setApiMode('live')
      persistSession(data.user, data.token)
      return { ok: true, user: sanitizeUser(data.user), mode: 'live' }
    } catch (err) {
      if (!isNetworkError(err)) {
        return {
          ok: false,
          message: err.response?.data?.message || 'Invalid email or password.',
        }
      }
      // Demo fallback when backend server is not running
      ensureSeeded()
      const allUsers = readStorage(STORAGE_KEYS.users, [])
      const found = allUsers.find(
        (u) => u.email.toLowerCase() === email.trim().toLowerCase() && u.password === password
      )
      if (!found) {
        return { ok: false, message: 'Invalid email or password. Try the demo credentials below.' }
      }
      const fakeToken = `demo-jwt-${found._id}-${Date.now()}`
      setApiMode('demo')
      persistSession(found, fakeToken)
      return { ok: true, user: sanitizeUser(found), mode: 'demo' }
    } finally {
      setLoading(false)
    }
  }

  const register = async ({ name, email, password, examGoal = 'Self Study' }) => {
    setLoading(true)
    try {
      const { data } = await api.post('/auth/register', { name, email, password, examGoal })
      setApiMode('live')
      persistSession(data.user, data.token)
      return { ok: true, user: sanitizeUser(data.user), mode: 'live' }
    } catch (err) {
      if (!isNetworkError(err)) {
        return {
          ok: false,
          message: err.response?.data?.message || 'Registration failed. Please try again.',
        }
      }
      ensureSeeded()
      const allUsers = readStorage(STORAGE_KEYS.users, [])
      const exists = allUsers.some((u) => u.email.toLowerCase() === email.trim().toLowerCase())
      if (exists) {
        return { ok: false, message: 'An account with this email already exists.' }
      }
      const newUser = {
        _id: `usr-${Date.now()}`,
        name: name.trim(),
        email: email.trim().toLowerCase(),
        password,
        role: 'user',
        phone: '',
        examGoal,
        createdAt: new Date().toISOString(),
      }
      const updated = [newUser, ...allUsers]
      writeStorage(STORAGE_KEYS.users, updated)
      setUsersList(updated.map(sanitizeUser))
      const fakeToken = `demo-jwt-${newUser._id}-${Date.now()}`
      setApiMode('demo')
      persistSession(newUser, fakeToken)
      return { ok: true, user: sanitizeUser(newUser), mode: 'demo' }
    } finally {
      setLoading(false)
    }
  }

  const logout = () => {
    setUser(null)
    window.localStorage.removeItem(STORAGE_KEYS.currentUser)
    window.localStorage.removeItem(STORAGE_KEYS.token)
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        usersList,
        isAuthenticated: Boolean(user),
        isAdmin: user?.role === 'admin',
        loading,
        apiMode,
        login,
        register,
        logout,
        refreshUsers,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
