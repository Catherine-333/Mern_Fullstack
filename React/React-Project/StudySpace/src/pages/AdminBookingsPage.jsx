import { useMemo, useState } from 'react'
import { FiSearch } from 'react-icons/fi'
import { useStudy } from '../context/StudyContext'
import { useToast } from '../context/ToastContext'
import { formatCurrency, formatDisplayDate } from '../data/seedData'

const STATUS_OPTIONS = ['Pending', 'Confirmed', 'Completed', 'Cancelled']

export default function AdminBookingsPage() {
  const { bookings, updateBookingStatus } = useStudy()
  const { showToast } = useToast()
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('All')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return bookings.filter((b) => {
      const matchFilter = filter === 'All' || b.bookingStatus === filter
      const matchQuery =
        !q ||
        b._id.toLowerCase().includes(q) ||
        (b.userName || '').toLowerCase().includes(q) ||
        b.studySpaceName.toLowerCase().includes(q) ||
        b.seatNumber.toLowerCase().includes(q)
      return matchFilter && matchQuery
    })
  }, [bookings, query, filter])

  const handleStatusChange = async (bookingId, nextStatus) => {
    const res = await updateBookingStatus(bookingId, nextStatus)
    if (res.ok) {
      showToast(`Booking ${bookingId} updated to ${nextStatus}.`, 'success')
    } else {
      showToast(res.message || 'Status update failed.', 'error')
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-[#0B1F3A] sm:text-3xl">All Bookings</h1>
        <p className="mt-1 text-sm text-slate-600">
          Review student reservations and update booking statuses in real time.
        </p>
      </div>

      <div className="flex flex-col justify-between gap-4 rounded-3xl border border-slate-200 bg-white p-4 shadow-sm lg:flex-row lg:items-center">
        <div className="flex flex-wrap gap-2">
          {['All', ...STATUS_OPTIONS].map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={`rounded-full px-4 py-1.5 text-xs font-bold transition ${
                filter === tab
                  ? 'bg-[#0B1F3A] text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="relative w-full lg:w-72">
          <FiSearch className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search ID, student, library..."
            className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-10 pr-4 text-sm focus:border-[#6D28D9] focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[820px] text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase tracking-wider text-slate-500">
              <tr>
                <th className="px-5 py-3.5 font-bold">Booking ID</th>
                <th className="px-5 py-3.5 font-bold">Student</th>
                <th className="px-5 py-3.5 font-bold">Library</th>
                <th className="px-5 py-3.5 font-bold">Date &amp; Time</th>
                <th className="px-5 py-3.5 font-bold">Seat</th>
                <th className="px-5 py-3.5 font-bold">Amount</th>
                <th className="px-5 py-3.5 font-bold">Update Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((bk) => (
                <tr key={bk._id} className="hover:bg-slate-50/80">
                  <td className="px-5 py-4 font-mono text-xs font-bold text-slate-700">{bk._id}</td>
                  <td className="px-5 py-4 font-semibold text-[#0B1F3A]">{bk.userName || 'Student'}</td>
                  <td className="px-5 py-4 text-slate-600">{bk.studySpaceName}</td>
                  <td className="px-5 py-4 text-slate-600">
                    {formatDisplayDate(bk.bookingDate)} · {bk.startTime} ({bk.duration}h)
                  </td>
                  <td className="px-5 py-4">
                    <span className="rounded-lg bg-purple-100 px-2.5 py-0.5 text-xs font-bold text-[#6D28D9]">
                      {bk.seatNumber}
                    </span>
                  </td>
                  <td className="px-5 py-4 font-extrabold text-[#0B1F3A]">
                    {formatCurrency(bk.totalAmount)}
                  </td>
                  <td className="px-5 py-4">
                    <select
                      value={bk.bookingStatus}
                      onChange={(e) => handleStatusChange(bk._id, e.target.value)}
                      className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-bold text-[#0B1F3A] focus:border-[#6D28D9] focus:outline-none"
                    >
                      {STATUS_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
