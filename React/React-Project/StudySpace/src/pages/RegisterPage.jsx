import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { FiAlertCircle, FiLock, FiMail, FiTarget, FiUser } from 'react-icons/fi'
import Logo from '../components/Logo'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'

export default function RegisterPage() {
  const navigate = useNavigate()
  const { register, loading } = useAuth()
  const { showToast } = useToast()

  const [form, setForm] = useState({
    name: '',
    email: '',
    examGoal: 'Competitive Exams',
    password: '',
    confirmPassword: '',
  })
  const [error, setError] = useState('')

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }))
    if (error) setError('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (form.name.trim().length < 2) {
      setError('Full name must be at least 2 characters.')
      return
    }
    if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) {
      setError('Please enter a valid email address.')
      return
    }
    if (form.password.length < 6) {
      setError('Password must be at least 6 characters long.')
      return
    }
    if (form.password !== form.confirmPassword) {
      setError('Passwords do not match.')
      return
    }

    const res = await register({
      name: form.name,
      email: form.email,
      password: form.password,
      examGoal: form.examGoal,
    })

    if (!res.ok) {
      setError(res.message)
      return
    }

    showToast('Account created successfully! Welcome to StudySpace.', 'success')
    navigate('/dashboard', { replace: true })
  }

  return (
    <div className="mx-auto grid min-h-[calc(100vh-4.5rem)] max-w-6xl items-center gap-10 px-4 py-12 lg:grid-cols-2 lg:px-8">
      <div className="hero-mesh hidden flex-col justify-between rounded-[2rem] p-10 text-white shadow-2xl lg:flex lg:min-h-[600px]">
        <Logo light />
        <div>
          <h2 className="text-3xl font-extrabold leading-tight">
            Build your quiet study habit in less than 2 minutes.
          </h2>
          <ul className="mt-6 space-y-3 text-sm text-cyan-100">
            <li>• Compare verified libraries, reading halls, and 24/7 lofts</li>
            <li>• Reserve your preferred seat with zero overlap conflicts</li>
            <li>• Separate daily subjects using the Study Planner &amp; Timer</li>
          </ul>
        </div>
        <p className="text-xs text-slate-400">Free forever for students · Instant local demo &amp; live MongoDB support</p>
      </div>

      <div className="mx-auto w-full max-w-md rounded-3xl border border-slate-200 bg-white p-7 shadow-xl shadow-navy-900/5 sm:p-9">
        <h1 className="text-2xl font-extrabold text-[#0B1F3A] sm:text-3xl">Create account</h1>
        <p className="mt-1.5 text-sm text-slate-500">Start booking peaceful study rooms near you.</p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
          <div>
            <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-600">
              Full Name
            </label>
            <div className="relative">
              <FiUser className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={form.name}
                onChange={handleChange('name')}
                placeholder="Arjun Karthik"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-4 text-sm font-medium focus:border-[#6D28D9] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#6D28D9]/20"
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-600">
              Email Address
            </label>
            <div className="relative">
              <FiMail className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="email"
                value={form.email}
                onChange={handleChange('email')}
                placeholder="student@email.com"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-4 text-sm font-medium focus:border-[#6D28D9] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#6D28D9]/20"
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-600">
              Primary Study Goal
            </label>
            <div className="relative">
              <FiTarget className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <select
                value={form.examGoal}
                onChange={handleChange('examGoal')}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-4 text-sm font-medium focus:border-[#6D28D9] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#6D28D9]/20"
              >
                <option>Competitive Exams</option>
                <option>UPSC / TNPSC</option>
                <option>GATE / Engineering</option>
                <option>NEET / JEE</option>
                <option>CA / Finance</option>
                <option>Coding &amp; Upskilling</option>
              </select>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-600">
                Password
              </label>
              <div className="relative">
                <FiLock className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="password"
                  value={form.password}
                  onChange={handleChange('password')}
                  placeholder="Min 6 chars"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-3 text-sm font-medium focus:border-[#6D28D9] focus:bg-white focus:outline-none"
                />
              </div>
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-600">
                Confirm
              </label>
              <div className="relative">
                <FiLock className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="password"
                  value={form.confirmPassword}
                  onChange={handleChange('confirmPassword')}
                  placeholder="Re-enter"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-3 text-sm font-medium focus:border-[#6D28D9] focus:bg-white focus:outline-none"
                />
              </div>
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
            {loading ? 'Creating account...' : 'Create Account'}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-600">
          Already have an account?{' '}
          <Link to="/login" className="font-bold text-[#6D28D9] hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  )
}
