import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { FiAlertCircle, FiEye, FiEyeOff, FiLock, FiMail } from 'react-icons/fi'
import Logo from '../components/Logo'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'

export default function LoginPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const { login, loading } = useAuth()
  const { showToast } = useToast()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPw, setShowPw] = useState(false)
  const [error, setError] = useState('')

  const redirectTo = location.state?.from

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    if (!email.trim() || !/^\S+@\S+\.\S+$/.test(email.trim())) {
      setError('Please enter a valid email address.')
      return
    }
    if (!password || password.length < 6) {
      setError('Password must be at least 6 characters.')
      return
    }

    const res = await login(email, password)
    if (!res.ok) {
      setError(res.message)
      return
    }

    showToast(`Welcome back, ${res.user.name.split(' ')[0]}!`, 'success')
    const userOnlyRoutes = ['/dashboard', '/my-bookings', '/study-planner']
    if (res.user.role === 'admin' && (!redirectTo || userOnlyRoutes.includes(redirectTo))) {
      navigate('/admin', { replace: true })
    } else if (redirectTo) {
      navigate(redirectTo, { replace: true })
    } else {
      navigate(res.user.role === 'admin' ? '/admin' : '/dashboard', { replace: true })
    }
  }

  const fillDemo = (demoEmail, demoPassword) => {
    setEmail(demoEmail)
    setPassword(demoPassword)
    setError('')
  }

  return (
    <div className="mx-auto grid min-h-[calc(100vh-4.5rem)] max-w-6xl items-center gap-10 px-4 py-12 lg:grid-cols-2 lg:px-8">
      {/* Left branding panel */}
      <div className="hero-mesh hidden flex-col justify-between rounded-[2rem] p-10 text-white shadow-2xl lg:flex lg:min-h-[560px]">
        <Logo light />
        <div>
          <h2 className="text-3xl font-extrabold leading-tight">
            Return to your calmest desk and daily study streak.
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-slate-300">
            Track upcoming seat bookings, manage study blocks with our built-in Pomodoro timer, and stay consistent every day.
          </p>
        </div>
        <div className="rounded-2xl border border-white/15 bg-white/10 p-4 text-xs text-cyan-100 backdrop-blur">
          “Switching from my noisy hostel to StudySpace doubled my daily productive hours in just one week.” — <strong className="text-white">Priya D., GATE Aspirant</strong>
        </div>
      </div>

      {/* Form */}
      <div className="mx-auto w-full max-w-md rounded-3xl border border-slate-200 bg-white p-7 shadow-xl shadow-navy-900/5 sm:p-9">
        <h1 className="text-2xl font-extrabold text-[#0B1F3A] sm:text-3xl">Welcome back</h1>
        <p className="mt-1.5 text-sm text-slate-500">Sign in to manage bookings and study schedules.</p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
          <div>
            <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-600">
              Email Address
            </label>
            <div className="relative">
              <FiMail className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-4 text-sm font-medium focus:border-[#6D28D9] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#6D28D9]/20"
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-600">
              Password
            </label>
            <div className="relative">
              <FiLock className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type={showPw ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-10 text-sm font-medium focus:border-[#6D28D9] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#6D28D9]/20"
              />
              <button
                type="button"
                onClick={() => setShowPw((v) => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                aria-label="Toggle password visibility"
              >
                {showPw ? <FiEyeOff className="h-4 w-4" /> : <FiEye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          {error && (
            <div className="flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-700">
              <FiAlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-2xl bg-gradient-to-r from-[#0B1F3A] via-[#6D28D9] to-[#06B6D4] py-3.5 text-sm font-bold text-white shadow-lg shadow-purple-900/20 transition hover:opacity-95 disabled:opacity-60"
          >
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        {/* Quick demo credential buttons */}
        <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-4">
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
            Quick Demo Login
          </p>
          <div className="mt-2.5 grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => fillDemo('student@studyspace.app', 'User@123')}
              className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-[#0B1F3A] transition hover:border-[#06B6D4] hover:text-cyan-700"
            >
              Demo Student
            </button>
            <button
              type="button"
              onClick={() => fillDemo('admin@studyspace.app', 'Admin@123')}
              className="rounded-xl border border-purple-200 bg-purple-50 px-3 py-2 text-xs font-bold text-[#6D28D9] transition hover:bg-purple-100"
            >
              Demo Admin
            </button>
          </div>
        </div>

        <p className="mt-6 text-center text-sm text-slate-600">
          Don&apos;t have an account?{' '}
          <Link to="/register" className="font-bold text-[#6D28D9] hover:underline">
            Register free
          </Link>
        </p>
      </div>
    </div>
  )
}
