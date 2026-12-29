import { useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { FiAlertCircle, FiArrowLeft, FiArrowRight, FiCalendar, FiClock, FiMapPin } from 'react-icons/fi'
import SeatSelector from '../components/SeatSelector'
import { useAuth } from '../context/AuthContext'
import { useStudy } from '../context/StudyContext'
import { useToast } from '../context/ToastContext'
import {
  DURATIONS,
  TIME_SLOTS,
  formatCurrency,
  formatDisplayDate,
  formatEndTime,
} from '../data/seedData'

export default function BookingPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { isAuthenticated } = useAuth()
  const { getSpaceById, getBookedSeatsForSlot, savePendingBooking } = useStudy()
  const { showToast } = useToast()

  const space = getSpaceById(id)

  const [bookingDate, setBookingDate] = useState(() => new Date().toISOString().slice(0, 10))
  const [startTime, setStartTime] = useState('09:00')
  const [duration, setDuration] = useState(3)
  const [selectedSeat, setSelectedSeat] = useState('')
  const [formError, setFormError] = useState('')

  const bookedSeats = useMemo(() => {
    if (!space) return []
    return getBookedSeatsForSlot(space._id, bookingDate, startTime, duration)
  }, [space, bookingDate, startTime, duration, getBookedSeatsForSlot])

  if (!space) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24 text-center">
        <h1 className="text-2xl font-bold text-[#0B1F3A]">Study space not found</h1>
        <Link to="/explore" className="mt-4 inline-block text-sm font-bold text-[#6D28D9] underline">
          Return to Explore
        </Link>
      </div>
    )
  }

  const effectiveSeat = bookedSeats.includes(selectedSeat) ? '' : selectedSeat
  const subtotal = space.pricePerHour * duration
  const discount = duration >= 6 ? Math.round(subtotal * 0.1) : 0
  const totalAmount = subtotal - discount

  const handleProceedToPayment = (e) => {
    e.preventDefault()
    if (!isAuthenticated) {
      showToast('Please log in to continue your seat reservation.', 'info')
      navigate('/login', { state: { from: `/book/${space._id}` } })
      return
    }
    if (space.availableSeats <= 0) {
      setFormError('No seats are currently open at this space.')
      return
    }
    if (!bookingDate) {
      setFormError('Please select a booking date.')
      return
    }
    if (!effectiveSeat) {
      setFormError('Please choose an available seat from the seat map.')
      return
    }

    setFormError('')
    savePendingBooking({
      studySpaceId: space._id,
      studySpaceName: space.name,
      studySpaceArea: space.area,
      studySpaceAddress: space.address,
      studySpaceImage: space.images?.[0] || '',
      bookingDate,
      startTime,
      duration,
      endTime: formatEndTime(startTime, duration),
      seatNumber: effectiveSeat,
      pricePerHour: space.pricePerHour,
      subtotal,
      discount,
      totalAmount,
    })

    navigate('/payment')
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <Link
        to={`/spaces/${space._id}`}
        className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-slate-600 transition hover:text-[#6D28D9]"
      >
        <FiArrowLeft className="h-4 w-4" /> Back to {space.name}
      </Link>

      <div className="mb-6">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#6D28D9]">
          Step 1 of 2 · Seat Selection
        </p>
        <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-[#0B1F3A]">
          Reserve Your Study Desk
        </h1>
      </div>

      <form onSubmit={handleProceedToPayment} className="grid gap-8 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-8">
          {/* Date & Time Controls */}
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-bold text-[#0B1F3A]">1. Choose Date, Time &amp; Duration</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-3">
              <div>
                <label className="mb-1.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500">
                  <FiCalendar className="h-3.5 w-3.5 text-[#6D28D9]" /> Booking Date
                </label>
                <input
                  type="date"
                  min={new Date().toISOString().slice(0, 10)}
                  value={bookingDate}
                  onChange={(e) => setBookingDate(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-semibold text-[#0B1F3A] focus:border-[#6D28D9] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#6D28D9]/20"
                />
              </div>

              <div>
                <label className="mb-1.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500">
                  <FiClock className="h-3.5 w-3.5 text-[#06B6D4]" /> Start Time
                </label>
                <select
                  value={startTime}
                  onChange={(e) => setStartTime(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-semibold text-[#0B1F3A] focus:border-[#6D28D9] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#6D28D9]/20"
                >
                  {TIME_SLOTS.map((slot) => (
                    <option key={slot} value={slot}>
                      {slot}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500">
                  Duration
                </label>
                <select
                  value={duration}
                  onChange={(e) => setDuration(Number(e.target.value))}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-semibold text-[#0B1F3A] focus:border-[#6D28D9] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#6D28D9]/20"
                >
                  {DURATIONS.map((hrs) => (
                    <option key={hrs} value={hrs}>
                      {hrs} {hrs === 1 ? 'Hour' : 'Hours'} {hrs >= 6 ? '(10% off)' : ''}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Seat Map */}
          <SeatSelector
            totalSeats={space.totalSeats}
            bookedSeats={bookedSeats}
            selectedSeat={effectiveSeat}
            onSelect={(seat) => {
              setSelectedSeat(seat)
              setFormError('')
            }}
            disabledAll={space.availableSeats <= 0}
          />
        </div>

        {/* Summary Card */}
        <div className="lg:col-span-4">
          <div className="sticky top-24 rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-navy-900/5">
            <div className="flex items-center gap-3">
              <img
                src={space.images?.[0]}
                alt={space.name}
                className="h-16 w-16 rounded-2xl object-cover"
              />
              <div className="min-w-0">
                <h3 className="truncate text-base font-bold text-[#0B1F3A]">{space.name}</h3>
                <p className="mt-0.5 flex items-center gap-1 text-xs text-slate-500">
                  <FiMapPin className="h-3 w-3 text-[#06B6D4]" /> {space.area}
                </p>
              </div>
            </div>

            <div className="mt-5 space-y-2.5 border-y border-slate-100 py-4 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-500">Date</span>
                <span className="font-semibold text-[#0B1F3A]">{formatDisplayDate(bookingDate)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Time Slot</span>
                <span className="font-semibold text-[#0B1F3A]">
                  {startTime} – {formatEndTime(startTime, duration)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Duration</span>
                <span className="font-semibold text-[#0B1F3A]">{duration} hrs</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Selected Seat</span>
                <span className={`font-extrabold ${effectiveSeat ? 'text-[#6D28D9]' : 'text-amber-600'}`}>
                  {effectiveSeat || 'Not selected'}
                </span>
              </div>
            </div>

            <div className="mt-4 space-y-2 text-sm">
              <div className="flex justify-between text-slate-600">
                <span>
                  {formatCurrency(space.pricePerHour)} × {duration} hrs
                </span>
                <span>{formatCurrency(subtotal)}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between font-medium text-emerald-600">
                  <span>Long Session Discount (10%)</span>
                  <span>−{formatCurrency(discount)}</span>
                </div>
              )}
              <div className="flex items-center justify-between border-t border-slate-100 pt-3">
                <span className="font-bold text-[#0B1F3A]">Total Payable</span>
                <span className="text-2xl font-extrabold text-[#0B1F3A]">
                  {formatCurrency(totalAmount)}
                </span>
              </div>
            </div>

            {formError && (
              <div className="mt-4 flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2.5 text-xs font-medium text-rose-700">
                <FiAlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{formError}</span>
              </div>
            )}

            <button
              type="submit"
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#0B1F3A] via-[#6D28D9] to-[#06B6D4] px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-purple-900/20 transition hover:opacity-95"
            >
              <span>Proceed to Payment</span>
              <FiArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </form>
    </div>
  )
}
