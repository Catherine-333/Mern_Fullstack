import { useState } from 'react'
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom'
import {
  FiBookOpen,
  FiClipboard,
  FiGrid,
  FiHome,
  FiLogOut,
  FiMenu,
  FiUsers,
  FiX,
} from 'react-icons/fi'
import Logo from '../components/Logo'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'

const ADMIN_LINKS = [
  { to: '/admin', label: 'Admin Overview', icon: FiGrid, end: true },
  { to: '/admin/spaces', label: 'Study Spaces', icon: FiBookOpen },
  { to: '/admin/bookings', label: 'All Bookings', icon: FiClipboard },
  { to: '/admin/users', label: 'Registered Users', icon: FiUsers },
]

export default function AdminLayout() {
  const { user, apiMode, logout } = useAuth()
  const { showToast } = useToast()
  const navigate = useNavigate()
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const handleLogout = () => {
    logout()
    showToast('Logged out of Admin Console.', 'info')
    navigate('/')
  }

  return (
    <div className="flex min-h-screen bg-[#F1F5F9]">
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-[#061326]/50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-68 flex-col bg-[#061326] text-slate-200 transition-transform duration-300 lg:static lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex h-18 items-center justify-between border-b border-white/10 px-6">
          <Logo light size="sm" />
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="rounded-lg p-1.5 text-slate-300 hover:bg-white/10 lg:hidden"
            aria-label="Close sidebar"
          >
            <FiX className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 space-y-1 px-4 py-6">
          <p className="mb-3 px-3 text-[11px] font-bold uppercase tracking-[0.16em] text-purple-300">
            Admin Management
          </p>
          {ADMIN_LINKS.map((item) => {
            const Icon = item.icon
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setSidebarOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition ${
                    isActive
                      ? 'bg-gradient-to-r from-[#6D28D9] to-[#06B6D4] text-white shadow-lg shadow-purple-950/40'
                      : 'text-slate-300 hover:bg-white/10 hover:text-white'
                  }`
                }
              >
                <Icon className="h-4.5 w-4.5 shrink-0" />
                <span>{item.label}</span>
              </NavLink>
            )
          })}

          <div className="mt-6 border-t border-white/10 pt-6">
            <Link
              to="/"
              onClick={() => setSidebarOpen(false)}
              className="flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold text-slate-300 transition hover:bg-white/10 hover:text-white"
            >
              <FiHome className="h-4.5 w-4.5" />
              <span>Public Website</span>
            </Link>
          </div>
        </nav>

        <div className="border-t border-white/10 p-4">
          <div className="mb-3 rounded-2xl bg-white/5 p-3">
            <div className="flex items-center justify-between">
              <p className="truncate text-sm font-bold text-white">{user?.name}</p>
              <span className="rounded-full bg-purple-500/25 px-2 py-0.5 text-[10px] font-bold uppercase text-purple-200">
                Admin
              </span>
            </div>
            <p className="mt-0.5 truncate text-xs text-slate-400">{user?.email}</p>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2.5 text-sm font-semibold text-rose-300 transition hover:bg-rose-500/20"
          >
            <FiLogOut className="h-4 w-4" /> Logout
          </button>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-slate-200 bg-white/90 px-4 backdrop-blur sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="rounded-xl border border-slate-200 p-2 text-[#0B1F3A] lg:hidden"
              aria-label="Open sidebar"
            >
              <FiMenu className="h-5 w-5" />
            </button>
            <span className="text-sm font-bold text-[#0B1F3A]">StudySpace Admin Console</span>
          </div>
          <span
            className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold ${
              apiMode === 'live'
                ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                : 'bg-cyan-50 text-[#0B1F3A] border border-cyan-200'
            }`}
          >
            <span
              className={`h-2 w-2 rounded-full ${
                apiMode === 'live' ? 'bg-emerald-500' : 'bg-cyan-500'
              }`}
            />
            {apiMode === 'live' ? 'Live API' : 'Local Demo Store'}
          </span>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
