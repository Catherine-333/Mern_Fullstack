import { useState } from 'react'
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom'
import {
  FiCalendar,
  FiCompass,
  FiGrid,
  FiHome,
  FiLogOut,
  FiMap,
  FiMenu,
  FiShield,
  FiX,
} from 'react-icons/fi'
import Logo from '../components/Logo'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'

const USER_LINKS = [
  { to: '/dashboard', label: 'Overview', icon: FiGrid, end: true },
  { to: '/my-bookings', label: 'My Bookings', icon: FiCompass },
  { to: '/study-planner', label: 'Study Planner', icon: FiCalendar },
  { to: '/explore', label: 'Explore Spaces', icon: FiHome },
  { to: '/map', label: 'Map View', icon: FiMap },
]

export default function DashboardLayout() {
  const { user, isAdmin, logout } = useAuth()
  const { showToast } = useToast()
  const navigate = useNavigate()
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const handleLogout = () => {
    logout()
    showToast('Logged out successfully.', 'info')
    navigate('/')
  }

  return (
    <div className="flex min-h-screen bg-[#F1F5F9]">
      {/* Mobile backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-[#061326]/50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-68 flex-col bg-[#0B1F3A] text-slate-200 transition-transform duration-300 lg:static lg:translate-x-0 ${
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
          <p className="mb-3 px-3 text-[11px] font-bold uppercase tracking-[0.16em] text-cyan-300/70">
            Student Workspace
          </p>
          {USER_LINKS.map((item) => {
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

          {isAdmin && (
            <div className="mt-6 pt-6 border-t border-white/10">
              <p className="mb-3 px-3 text-[11px] font-bold uppercase tracking-[0.16em] text-purple-300/80">
                Administration
              </p>
              <Link
                to="/admin"
                onClick={() => setSidebarOpen(false)}
                className="flex items-center gap-3 rounded-xl bg-white/10 px-3.5 py-2.5 text-sm font-semibold text-cyan-200 transition hover:bg-white/15"
              >
                <FiShield className="h-4.5 w-4.5" />
                <span>Switch to Admin</span>
              </Link>
            </div>
          )}
        </nav>

        <div className="border-t border-white/10 p-4">
          <div className="mb-3 flex items-center gap-3 rounded-2xl bg-white/5 p-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#6D28D9] to-[#06B6D4] text-sm font-bold text-white">
              {user?.name?.charAt(0).toUpperCase()}
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-bold text-white">{user?.name}</p>
              <p className="truncate text-xs text-slate-400">{user?.examGoal || user?.email}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2.5 text-sm font-semibold text-rose-300 transition hover:bg-rose-500/20 hover:text-rose-200"
          >
            <FiLogOut className="h-4 w-4" /> Logout
          </button>
        </div>
      </aside>

      {/* Main content */}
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
            <span className="text-sm font-semibold text-slate-600">
              StudySpace Student Portal
            </span>
          </div>
          <div className="flex items-center gap-3">
            <Link
              to="/explore"
              className="rounded-xl bg-gradient-to-r from-[#0B1F3A] to-[#6D28D9] px-4 py-2 text-xs font-bold text-white shadow-sm transition hover:opacity-95 sm:text-sm"
            >
              + Book a Seat
            </Link>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
