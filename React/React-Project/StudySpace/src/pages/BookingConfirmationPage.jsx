import { Link, useLocation, useParams } from 'react-router-dom'
import { FiCalendar, FiCheckCircle, FiCompass, FiMapPin, FiPrinter } from 'react-icons/fi'
import { useStudy } from '../context/StudyContext'
import { formatCurrency, formatDisplayDate, formatEndTime } from '../data/seedData'

export default function BookingConfirmationPage() {
  const { bookingId } = useParams()
  const location = useLocation()
  const { bookings } = useStudy()

  const booking =
    location.state?.booking || bookings.find((b) => b._id === bookingId)

  if (!booking) {
    return (
      <div className="mx-auto max-w-xl px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-[#0B1F3A]">Booking receipt not found</h1>
        <Link
          to="/my-bookings"
          className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#0B1F3A] px-5 py-2.5 text-sm font-bold text-white"
        >
          Go to My Bookings
        </Link>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-2xl shadow-navy-900/10 animate-fade-up">
        <div className="hero-mesh px-6 py-10 text-center text-white">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-400/20 text-emerald-300 ring-4 ring-emerald-400/20">
            <FiCheckCircle className="h-9 w-9" />
          </div>
          <h1 className="mt-4 text-3xl font-extrabold">Booking Confirmed!</h1>
          <p className="mt-2 text-sm text-cyan-100">
            Your peaceful desk is reserved. Booking ID: <strong className="text-white">{booking._id}</strong>
          </p>
        </div>

        <div className="p-6 sm:p-8">
          <div className="flex items-center gap-4 rounded-2xl bg-slate-50 p-4">
            {booking.studySpaceImage && (
              <img
                src={booking.studySpaceImage}
                alt={booking.studySpaceName}
                className="h-16 w-16 rounded-xl object-cover"
              />
            )}
            <div>
              <h2 className="text-lg font-bold text-[#0B1F3A]">{booking.studySpaceName}</h2>
              <p className="mt-0.5 flex items-center gap-1 text-xs text-slate-500">
                <FiMapPin className="h-3.5 w-3.5 text-[#06B6D4]" /> {booking.studySpaceArea}
              </p>
            </div>
          </div>

          <dl className="mt-6 grid grid-cols-2 gap-4 rounded-2xl border border-slate-100 p-4 text-sm">
            <div>
              <dt className="text-xs font-medium text-slate-500">Date</dt>
              <dd className="mt-0.5 font-bold text-[#0B1F3A]">
                {formatDisplayDate(booking.bookingDate)}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-slate-500">Time Slot</dt>
              <dd className="mt-0.5 font-bold text-[#0B1F3A]">
                {booking.startTime} – {formatEndTime(booking.startTime, booking.duration)}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-slate-500">Seat Number</dt>
              <dd className="mt-0.5 inline-flex rounded-lg bg-purple-100 px-2.5 py-0.5 text-xs font-extrabold text-[#6D28D9]">
                {booking.seatNumber}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-slate-500">Booking Status</dt>
              <dd className="mt-0.5 inline-flex rounded-lg bg-emerald-100 px-2.5 py-0.5 text-xs font-extrabold text-emerald-700">
                {booking.bookingStatus}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-slate-500">Payment Method</dt>
              <dd className="mt-0.5 font-bold text-[#0B1F3A]">{booking.paymentMethod || 'UPI'}</dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-slate-500">Total Paid (Demo)</dt>
              <dd className="mt-0.5 text-lg font-extrabold text-[#0B1F3A]">
                {formatCurrency(booking.totalAmount)}
              </dd>
            </div>
          </dl>

          <div className="mt-7 grid gap-3 sm:grid-cols-3">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-bold text-[#0B1F3A] hover:bg-slate-50"
            >
              <FiPrinter className="h-4 w-4" /> Print
            </button>
            <Link
              to="/study-planner"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-cyan-50 px-4 py-2.5 text-sm font-bold text-[#0B1F3A] hover:bg-cyan-100"
            >
              <FiCalendar className="h-4 w-4 text-cyan-600" /> Plan Session
            </Link>
            <Link
              to="/my-bookings"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#0B1F3A] to-[#6D28D9] px-4 py-2.5 text-sm font-bold text-white shadow-md hover:opacity-95"
            >
              <FiCompass className="h-4 w-4" /> My Bookings
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
