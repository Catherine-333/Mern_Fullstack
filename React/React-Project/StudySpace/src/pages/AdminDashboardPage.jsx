import { Link } from 'react-router-dom'
import {
  FiArrowRight,
  FiBookOpen,
  FiClipboard,
  FiDollarSign,
  FiUsers,
} from 'react-icons/fi'
import { useAuth } from '../context/AuthContext'
import { useStudy } from '../context/StudyContext'
import { formatCurrency, formatDisplayDate } from '../data/seedData'

export default function AdminDashboardPage() {
  const { spaces, bookings } = useStudy()
  const { usersList } = useAuth()

  const totalRevenue = bookings
    .filter((b) => b.bookingStatus !== 'Cancelled')
    .reduce((sum, b) => sum + Number(b.totalAmount || 0), 0)
  const totalOpenSeats = spaces.reduce((sum, s) => sum + Number(s.availableSeats || 0), 0)
  const totalCapacity = spaces.reduce((sum, s) => sum + Number(s.totalSeats || 0), 0)

  const kpis = [
    { label: 'Total Libraries', value: spaces.length, sub: `${totalOpenSeats}/${totalCapacity} seats open`, icon: FiBookOpen, gradient: 'from-[#0B1F3A] to-[#163A66]' },
    { label: 'Total Bookings', value: bookings.length, sub: `${bookings.filter((b) => b.bookingStatus === 'Pending').length} pending approval`, icon: FiClipboard, gradient: 'from-[#6D28D9] to-[#8B5CF6]' },
    { label: 'Registered Users', value: usersList.length, sub: `${usersList.filter((u) => u.role === 'user').length} active students`, icon: FiUsers, gradient: 'from-[#06B6D4] to-sky-500' },
    { label: 'Demo Revenue', value: formatCurrency(totalRevenue), sub: 'Excludes cancelled bookings', icon: FiDollarSign, gradient: 'from-emerald-500 to-teal-500' },
  ]

  return (
    <div className="space-y-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-2xl font-extrabold text-[#0B1F3A] sm:text-3xl">Admin Overview</h1>
          <p className="mt-1 text-sm text-slate-600">
            Monitor libraries, live seat utilization, bookings, and registered students.
          </p>
        </div>
        <Link
          to="/admin/spaces"
          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#0B1F3A] to-[#6D28D9] px-5 py-2.5 text-sm font-bold text-white shadow-sm hover:opacity-95"
        >
          Manage Study Spaces <FiArrowRight className="h-4 w-4" />
        </Link>
      </div>

      {/* KPIs */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {kpis.map((item) => {
          const Icon = item.icon
          return (
            <div
              key={item.label}
              className="card-elevated rounded-3xl border border-slate-200 bg-white p-5"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    {item.label}
                  </p>
                  <p className="mt-2 text-3xl font-extrabold text-[#0B1F3A]">{item.value}</p>
                  <p className="mt-1 text-xs text-slate-500">{item.sub}</p>
                </div>
                <span
                  className={`flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow ${item.gradient}`}
                >
                  <Icon className="h-5 w-5" />
                </span>
              </div>
            </div>
          )
        })}
      </div>

      {/* Occupancy + Recent bookings */}
      <div className="grid gap-6 xl:grid-cols-12">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm xl:col-span-4">
          <h2 className="text-lg font-bold text-[#0B1F3A]">Seat Availability by Space</h2>
          <div className="mt-4 space-y-4">
            {spaces.slice(0, 6).map((sp) => {
              const occupied = sp.totalSeats - sp.availableSeats
              const pct = sp.totalSeats ? Math.round((occupied / sp.totalSeats) * 100) : 0
              return (
                <div key={sp._id}>
                  <div className="flex items-center justify-between gap-2 text-xs font-semibold">
                    <span className="truncate text-[#0B1F3A]">{sp.name}</span>
                    <span className="shrink-0 text-slate-500">
                      {sp.availableSeats} open / {sp.totalSeats}
                    </span>
                  </div>
                  <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-slate-100">
                    <div
                      className={`h-full rounded-full ${
                        pct > 85
                          ? 'bg-rose-500'
                          : pct > 55
                            ? 'bg-amber-500'
                            : 'bg-gradient-to-r from-[#6D28D9] to-[#06B6D4]'
                      }`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm xl:col-span-8">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-bold text-[#0B1F3A]">Latest Bookings</h2>
            <Link to="/admin/bookings" className="text-sm font-bold text-[#6D28D9] hover:underline">
              View all
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-100 text-xs uppercase tracking-wider text-slate-500">
                  <th className="pb-3 pr-3 font-bold">Student</th>
                  <th className="pb-3 pr-3 font-bold">Space</th>
                  <th className="pb-3 pr-3 font-bold">Date</th>
                  <th className="pb-3 pr-3 font-bold">Total</th>
                  <th className="pb-3 text-right font-bold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {bookings.slice(0, 6).map((bk) => (
                  <tr key={bk._id} className="hover:bg-slate-50">
                    <td className="py-3 pr-3 font-semibold text-[#0B1F3A] whitespace-nowrap">{bk.userName || 'Student'}</td>
                    <td className="max-w-[190px] truncate py-3 pr-3 text-slate-600">{bk.studySpaceName}</td>
                    <td className="py-3 pr-3 text-slate-500 whitespace-nowrap">{formatDisplayDate(bk.bookingDate)}</td>
                    <td className="py-3 pr-3 font-bold text-[#0B1F3A] whitespace-nowrap">{formatCurrency(bk.totalAmount)}</td>
                    <td className="py-3 text-right whitespace-nowrap">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                          bk.bookingStatus === 'Confirmed'
                            ? 'bg-emerald-100 text-emerald-700'
                            : bk.bookingStatus === 'Pending'
                              ? 'bg-amber-100 text-amber-700'
                              : bk.bookingStatus === 'Completed'
                                ? 'bg-blue-100 text-blue-700'
                                : 'bg-rose-100 text-rose-700'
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
        </div>
      </div>
    </div>
  )
}
