import { Link } from 'react-router-dom'
import {
  FiArrowRight,
  FiCalendar,
  FiCheckCircle,
  FiClock,
  FiCompass,
  FiXCircle,
} from 'react-icons/fi'
import SpaceCard from '../components/SpaceCard'
import { useAuth } from '../context/AuthContext'
import { useStudy } from '../context/StudyContext'
import { formatCurrency, formatDisplayDate } from '../data/seedData'

const STATUS_STYLE = {
  Confirmed: 'bg-emerald-100 text-emerald-700',
  Pending: 'bg-amber-100 text-amber-700',
  Completed: 'bg-blue-100 text-blue-700',
  Cancelled: 'bg-rose-100 text-rose-700',
}

export default function UserDashboardPage() {
  const { user } = useAuth()
  const { userBookings, recentlyViewedSpaces, studyPlans } = useStudy()

  const totalBookings = userBookings.length
  const upcomingCount = userBookings.filter(
    (b) => b.bookingStatus === 'Confirmed' || b.bookingStatus === 'Pending'
  ).length
  const completedCount = userBookings.filter((b) => b.bookingStatus === 'Completed').length
  const cancelledCount = userBookings.filter((b) => b.bookingStatus === 'Cancelled').length
  const completedPlans = studyPlans.filter((p) => p.completed).length

  const stats = [
    { label: 'Total Bookings', value: totalBookings, icon: FiCompass, color: 'from-[#0B1F3A] to-[#163A66]' },
    { label: 'Upcoming Bookings', value: upcomingCount, icon: FiClock, color: 'from-[#6D28D9] to-[#8B5CF6]' },
    { label: 'Completed Bookings', value: completedCount, icon: FiCheckCircle, color: 'from-emerald-500 to-teal-500' },
    { label: 'Cancelled Bookings', value: cancelledCount, icon: FiXCircle, color: 'from-rose-500 to-pink-500' },
  ]

  return (
    <div className="space-y-8">
      {/* Welcome Banner */}
      <div className="hero-mesh flex flex-col justify-between gap-6 rounded-3xl p-6 text-white shadow-xl sm:flex-row sm:items-center sm:p-8">
        <div>
          <span className="inline-flex rounded-full border border-cyan-300/30 bg-cyan-400/15 px-3 py-1 text-xs font-bold text-cyan-200">
            Goal: {user?.examGoal || 'Focused Learning'}
          </span>
          <h1 className="mt-3 text-2xl font-extrabold sm:text-3xl">
            Welcome back, {user?.name?.split(' ')[0]} 👋
          </h1>
          <p className="mt-1.5 max-w-xl text-sm text-slate-300">
            You have <strong className="text-white">{upcomingCount}</strong> active booking(s) and have completed <strong className="text-cyan-200">{completedPlans}/{studyPlans.length}</strong> planned study sessions.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            to="/study-planner"
            className="inline-flex items-center gap-2 rounded-xl bg-cyan-400 px-5 py-2.5 text-sm font-bold text-[#0B1F3A] transition hover:bg-cyan-300"
          >
            <FiCalendar className="h-4 w-4" /> Study Planner
          </Link>
          <Link
            to="/explore"
            className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-2.5 text-sm font-bold text-white hover:bg-white/20"
          >
            Book New Seat
          </Link>
        </div>
      </div>

      {/* KPI Grid */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <div
              key={stat.label}
              className="card-elevated flex items-center justify-between rounded-3xl border border-slate-200 bg-white p-5"
            >
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  {stat.label}
                </p>
                <p className="mt-2 text-3xl font-extrabold text-[#0B1F3A]">{stat.value}</p>
              </div>
              <span
                className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-md ${stat.color}`}
              >
                <Icon className="h-5 w-5" />
              </span>
            </div>
          )
        })}
      </div>

      {/* Recent Bookings Preview */}
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-bold text-[#0B1F3A]">Recent Bookings</h2>
          <Link
            to="/my-bookings"
            className="inline-flex items-center gap-1 text-sm font-bold text-[#6D28D9] hover:underline"
          >
            Manage all <FiArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {userBookings.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-200 py-10 text-center">
            <p className="text-sm font-semibold text-slate-600">No bookings yet.</p>
            <Link
              to="/explore"
              className="mt-3 inline-flex rounded-xl bg-[#0B1F3A] px-4 py-2 text-xs font-bold text-white"
            >
              Find a Study Room
            </Link>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] text-left text-sm">
              <thead>
                <tr className="border-b border-slate-100 text-xs uppercase tracking-wider text-slate-500">
                  <th className="pb-3 font-bold">Booking ID</th>
                  <th className="pb-3 font-bold">Library</th>
                  <th className="pb-3 font-bold">Date &amp; Time</th>
                  <th className="pb-3 font-bold">Seat</th>
                  <th className="pb-3 font-bold">Amount</th>
                  <th className="pb-3 font-bold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {userBookings.slice(0, 4).map((bk) => (
                  <tr key={bk._id} className="hover:bg-slate-50">
                    <td className="py-3.5 font-mono text-xs font-bold text-slate-700">{bk._id}</td>
                    <td className="py-3.5 font-semibold text-[#0B1F3A]">{bk.studySpaceName}</td>
                    <td className="py-3.5 text-slate-600">
                      {formatDisplayDate(bk.bookingDate)} · {bk.startTime}
                    </td>
                    <td className="py-3.5">
                      <span className="rounded-lg bg-purple-100 px-2 py-0.5 text-xs font-bold text-[#6D28D9]">
                        {bk.seatNumber}
                      </span>
                    </td>
                    <td className="py-3.5 font-bold text-[#0B1F3A]">{formatCurrency(bk.totalAmount)}</td>
                    <td className="py-3.5">
                      <span
                        className={`rounded-full px-2.5 py-1 text-[11px] font-bold ${
                          STATUS_STYLE[bk.bookingStatus] || 'bg-slate-100 text-slate-700'
                        }`}
                      >
                        {bk.bookingStatus}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Recently Viewed Spaces */}
      {recentlyViewedSpaces.length > 0 && (
        <div>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-bold text-[#0B1F3A]">Recently Viewed Spaces</h2>
            <Link to="/explore" className="text-sm font-bold text-[#6D28D9] hover:underline">
              Explore more
            </Link>
          </div>
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {recentlyViewedSpaces.slice(0, 3).map((sp) => (
              <SpaceCard key={sp._id} space={sp} />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
