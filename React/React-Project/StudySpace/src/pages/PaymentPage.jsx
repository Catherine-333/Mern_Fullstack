import { useRef, useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import {
  FiAlertCircle,
  FiArrowLeft,
  FiCheckCircle,
  FiCreditCard,
  FiLock,
  FiShield,
  FiSmartphone,
} from 'react-icons/fi'
import { useStudy } from '../context/StudyContext'
import { useToast } from '../context/ToastContext'
import { formatCurrency, formatDisplayDate } from '../data/seedData'

const METHODS = [
  { id: 'UPI', label: 'UPI (GPay / PhonePe / Paytm)', icon: FiSmartphone },
  { id: 'Debit Card', label: 'Debit Card', icon: FiCreditCard },
  { id: 'Credit Card', label: 'Credit Card', icon: FiCreditCard },
]

export default function PaymentPage() {
  const navigate = useNavigate()
  const { pendingBooking, createBooking } = useStudy()
  const { showToast } = useToast()

  const [method, setMethod] = useState('UPI')
  const [upiId, setUpiId] = useState('student@upi')
  const [cardNumber, setCardNumber] = useState('4532 •••• •••• 8910')
  const [expiry, setExpiry] = useState('08/29')
  const [cvv, setCvv] = useState('427')
  const [processing, setProcessing] = useState(false)
  const [error, setError] = useState('')
  const confirmedRef = useRef(false)

  if (!pendingBooking && !confirmedRef.current) {
    return <Navigate to="/explore" replace />
  }

  if (!pendingBooking) {
    return null
  }

  const handlePay = async (e) => {
    e.preventDefault()
    setError('')

    if (method === 'UPI' && !upiId.includes('@')) {
      setError('Please enter a valid demo UPI ID (for example: name@upi).')
      return
    }
    if ((method === 'Debit Card' || method === 'Credit Card') && (cardNumber.length < 12 || cvv.length < 3)) {
      setError('Please complete the demo card fields.')
      return
    }

    setProcessing(true)
    // Short UX delay simulating payment verification
    await new Promise((r) => setTimeout(r, 900))

    confirmedRef.current = true
    const res = await createBooking(pendingBooking, method)
    setProcessing(false)

    if (!res.ok) {
      confirmedRef.current = false
      setError(res.message || 'Could not confirm booking.')
      return
    }

    showToast('Demo payment successful! Your study seat is confirmed.', 'success')
    navigate(`/booking-confirmation/${res.booking._id}`, {
      state: { booking: res.booking },
      replace: true,
    })
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
      <Link
        to={`/book/${pendingBooking.studySpaceId}`}
        className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-slate-600 transition hover:text-[#6D28D9]"
      >
        <FiArrowLeft className="h-4 w-4" /> Modify seat or time
      </Link>

      <div className="mb-6">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#6D28D9]">
          Step 2 of 2 · Demo Checkout
        </p>
        <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-[#0B1F3A]">
          Complete Payment
        </h1>
        <div className="mt-3 inline-flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-3.5 py-1 text-xs font-semibold text-amber-800">
          <FiShield className="h-3.5 w-3.5" />
          Demo payment interface only — no real money is charged.
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        <form onSubmit={handlePay} className="space-y-6 lg:col-span-7">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-bold text-[#0B1F3A]">Choose Payment Method</h2>
            <div className="mt-4 space-y-3">
              {METHODS.map((item) => {
                const Icon = item.icon
                const active = method === item.id
                return (
                  <label
                    key={item.id}
                    className={`flex cursor-pointer items-center justify-between rounded-2xl border p-4 transition ${
                      active
                        ? 'border-[#6D28D9] bg-purple-50/60 ring-2 ring-[#6D28D9]/15'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="method"
                        value={item.id}
                        checked={active}
                        onChange={() => setMethod(item.id)}
                        className="h-4 w-4 accent-[#6D28D9]"
                      />
                      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-[#6D28D9] shadow-sm">
                        <Icon className="h-4.5 w-4.5" />
                      </span>
                      <span className="text-sm font-bold text-[#0B1F3A]">{item.label}</span>
                    </div>
                    {active && <FiCheckCircle className="h-5 w-5 text-[#6D28D9]" />}
                  </label>
                )
              })}
            </div>

            <div className="mt-6 rounded-2xl border border-slate-100 bg-slate-50 p-4">
              {method === 'UPI' ? (
                <div>
                  <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-500">
                    Demo UPI ID
                  </label>
                  <input
                    type="text"
                    value={upiId}
                    onChange={(e) => setUpiId(e.target.value)}
                    placeholder="yourname@upi"
                    className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-medium focus:border-[#6D28D9] focus:outline-none focus:ring-2 focus:ring-[#6D28D9]/20"
                  />
                </div>
              ) : (
                <div className="space-y-3">
                  <div>
                    <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-500">
                      Demo Card Number
                    </label>
                    <input
                      type="text"
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-medium focus:border-[#6D28D9] focus:outline-none"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-500">
                        Expiry
                      </label>
                      <input
                        type="text"
                        value={expiry}
                        onChange={(e) => setExpiry(e.target.value)}
                        className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-medium focus:border-[#6D28D9] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-500">
                        CVV (Demo)
                      </label>
                      <input
                        type="text"
                        maxLength={4}
                        value={cvv}
                        onChange={(e) => setCvv(e.target.value)}
                        className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-medium focus:border-[#6D28D9] focus:outline-none"
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>

            {error && (
              <div className="mt-4 flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-700">
                <FiAlertCircle className="h-4 w-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={processing}
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#0B1F3A] via-[#6D28D9] to-[#06B6D4] px-6 py-4 text-sm font-bold text-white shadow-lg shadow-purple-900/20 transition hover:opacity-95 disabled:opacity-60"
            >
              <FiLock className="h-4 w-4" />
              <span>
                {processing
                  ? 'Confirming Demo Payment...'
                  : `Pay ${formatCurrency(pendingBooking.totalAmount)} & Confirm Seat`}
              </span>
            </button>
          </div>
        </form>

        {/* Booking Summary */}
        <div className="lg:col-span-5">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-navy-900/5">
            <h2 className="text-lg font-bold text-[#0B1F3A]">Booking Summary</h2>
            <div className="mt-4 flex items-center gap-3 rounded-2xl bg-slate-50 p-3">
              <img
                src={pendingBooking.studySpaceImage}
                alt={pendingBooking.studySpaceName}
                className="h-14 w-14 rounded-xl object-cover"
              />
              <div className="min-w-0">
                <p className="truncate text-sm font-bold text-[#0B1F3A]">
                  {pendingBooking.studySpaceName}
                </p>
                <p className="truncate text-xs text-slate-500">{pendingBooking.studySpaceArea}</p>
              </div>
            </div>

            <div className="mt-4 space-y-2.5 border-y border-slate-100 py-4 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-500">Date</span>
                <span className="font-semibold text-[#0B1F3A]">
                  {formatDisplayDate(pendingBooking.bookingDate)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Time</span>
                <span className="font-semibold text-[#0B1F3A]">
                  {pendingBooking.startTime} – {pendingBooking.endTime}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Seat Number</span>
                <span className="rounded-lg bg-purple-100 px-2.5 py-0.5 text-xs font-extrabold text-[#6D28D9]">
                  {pendingBooking.seatNumber}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Payment Status</span>
                <span className="font-semibold text-amber-600">Awaiting Confirmation</span>
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between">
              <span className="text-sm font-bold text-[#0B1F3A]">Total Amount</span>
              <span className="text-3xl font-extrabold text-[#0B1F3A]">
                {formatCurrency(pendingBooking.totalAmount)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
