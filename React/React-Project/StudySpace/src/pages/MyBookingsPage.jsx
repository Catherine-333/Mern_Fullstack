import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { FiCalendar, FiEye, FiSearch, FiXCircle } from 'react-icons/fi'
import Modal from '../components/Modal'
import { useStudy } from '../context/StudyContext'
import { useToast } from '../context/ToastContext'
import { formatCurrency, formatDisplayDate, formatEndTime } from '../data/seedData'

const STATUS_BADGES = {
  Pending: 'bg-amber-100 text-amber-800 border-amber-200',
  Confirmed: 'bg-emerald-100 text-emerald-800 border-emerald-200',
  Completed: 'bg-blue-100 text-blue-800 border-blue-200',
  Cancelled: 'bg-rose-100 text-rose-800 border-rose-200',
}

export default function MyBookingsPage() {
  const { userBookings, updateBookingStatus } = useStudy()
  const { showToast } = useToast()

  const [statusFilter, setStatusFilter] = useState('All')
  const [search, setSearch] = useState('')
  const [cancelTarget, setCancelTarget] = useState(null)

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    return userBookings.filter((bk) => {
      const matchStatus = statusFilter === 'All' || bk.bookingStatus === statusFilter
      const matchQuery =
        !q ||
        bk._id.toLowerCase().includes(q) ||
        bk.studySpaceName.toLowerCase().includes(q) ||
        bk.seatNumber.toLowerCase().includes(q)
      return matchStatus && matchQuery
    })
  }, [userBookings, statusFilter, search])

  const handleCancelConfirm = async () => {
    if (!cancelTarget) return
    const res = await updateBookingStatus(cancelTarget._id, 'Cancelled')
    if (res.ok) {
      showToast(`Booking ${cancelTarget._id} cancelled. Seat released.`, 'info')
    } else {
      showToast(res.message || 'Could not cancel booking.', 'error')
    }
    setCancelTarget(null)
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-2xl font-extrabold text-[#0B1F3A] sm:text-3xl">My Bookings</h1>
          <p className="mt-1 text-sm text-slate-600">
            Track status, view digital receipts, or cancel upcoming reservations.
          </p>
        </div>
        <Link
          to="/explore"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#0B1F3A] to-[#6D28D9] px-5 py-2.5 text-sm font-bold text-white shadow-sm hover:opacity-95"
        >
          <FiCalendar className="h-4 w-4" /> New Booking
        </Link>
      </div>

      {/* Filters */}
      <div className="flex flex-col justify-between gap-4 rounded-3xl border border-slate-200 bg-white p-4 shadow-sm lg:flex-row lg:items-center">
        <div className="flex flex-wrap gap-2">
          {['All', 'Confirmed', 'Pending', 'Completed', 'Cancelled'].map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setStatusFilter(tab)}
              className={`rounded-full px-4 py-1.5 text-xs font-bold transition ${
                statusFilter === tab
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
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search ID, library, seat..."
            className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-10 pr-4 text-sm focus:border-[#6D28D9] focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        {filtered.length === 0 ? (
          <div className="py-16 text-center">
            <p className="text-base font-bold text-[#0B1F3A]">No bookings found</p>
            <p className="mt-1 text-sm text-slate-500">
              Try changing the status filter or reserve your next study desk.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[780px] text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase tracking-wider text-slate-500">
                <tr>
                  <th className="px-5 py-3.5 font-bold">Booking ID</th>
                  <th className="px-5 py-3.5 font-bold">Library</th>
                  <th className="px-5 py-3.5 font-bold">Date</th>
                  <th className="px-5 py-3.5 font-bold">Time</th>
                  <th className="px-5 py-3.5 font-bold">Seat</th>
                  <th className="px-5 py-3.5 font-bold">Total</th>
                  <th className="px-5 py-3.5 font-bold">Status</th>
                  <th className="px-5 py-3.5 text-right font-bold">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.map((bk) => {
                  const canCancel =
                    bk.bookingStatus === 'Confirmed' || bk.bookingStatus === 'Pending'
                  return (
                    <tr key={bk._id} className="transition hover:bg-slate-50/80">
                      <td className="px-5 py-4 font-mono text-xs font-bold text-slate-700">
                        {bk._id}
                      </td>
                      <td className="px-5 py-4">
                        <p className="font-bold text-[#0B1F3A]">{bk.studySpaceName}</p>
                        <p className="text-xs text-slate-500">{bk.studySpaceArea}</p>
                      </td>
                      <td className="px-5 py-4 text-slate-700">
                        {formatDisplayDate(bk.bookingDate)}
                      </td>
                      <td className="px-5 py-4 text-slate-700">
                        {bk.startTime} – {formatEndTime(bk.startTime, bk.duration)}
                        <span className="block text-[11px] text-slate-400">{bk.duration} hrs</span>
                      </td>
                      <td className="px-5 py-4">
                        <span className="rounded-lg bg-purple-100 px-2.5 py-1 text-xs font-extrabold text-[#6D28D9]">
                          {bk.seatNumber}
                        </span>
                      </td>
                      <td className="px-5 py-4 font-extrabold text-[#0B1F3A]">
                        {formatCurrency(bk.totalAmount)}
                        <span className="block text-[11px] font-medium text-slate-400">
                          {bk.paymentStatus}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <span
                          className={`inline-flex rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${
                            STATUS_BADGES[bk.bookingStatus] || 'bg-slate-100 text-slate-700'
                          }`}
                        >
                          {bk.bookingStatus}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex items-center justify-end gap-2">
                          <Link
                            to={`/booking-confirmation/${bk._id}`}
                            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-semibold text-[#0B1F3A] hover:bg-slate-100"
                          >
                            <FiEye className="h-3.5 w-3.5" /> Receipt
                          </Link>
                          {canCancel && (
                            <button
                              type="button"
                              onClick={() => setCancelTarget(bk)}
                              className="inline-flex items-center gap-1 rounded-lg border border-rose-200 bg-rose-50 px-2.5 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-100"
                            >
                              <FiXCircle className="h-3.5 w-3.5" /> Cancel
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Cancel Confirmation Modal */}
      <Modal
        open={Boolean(cancelTarget)}
        onClose={() => setCancelTarget(null)}
        title="Cancel Booking?"
        subtitle={cancelTarget ? `${cancelTarget.studySpaceName} · Seat ${cancelTarget.seatNumber}` : ''}
        size="sm"
      >
        <p className="text-sm leading-relaxed text-slate-600">
          Are you sure you want to cancel booking <strong>{cancelTarget?._id}</strong>? Your seat will be released immediately and demo payment status will update to Refunded.
        </p>
        <div className="mt-6 flex justify-end gap-3">
          <button
            type="button"
            onClick={() => setCancelTarget(null)}
            className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            Keep Booking
          </button>
          <button
            type="button"
            onClick={handleCancelConfirm}
            className="rounded-xl bg-rose-600 px-4 py-2 text-sm font-bold text-white hover:bg-rose-700"
          >
            Yes, Cancel Seat
          </button>
        </div>
      </Modal>
    </div>
  )
}
