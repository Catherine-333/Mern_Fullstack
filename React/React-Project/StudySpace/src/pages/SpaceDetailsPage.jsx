import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import {
  FiArrowLeft,
  FiArrowRight,
  FiClock,
  FiMapPin,
  FiMessageSquare,
  FiSend,
  FiStar,
  FiUsers,
} from 'react-icons/fi'
import FacilityBadge from '../components/FacilityBadge'
import RatingStars from '../components/RatingStars'
import SpaceMap from '../components/SpaceMap'
import { useAuth } from '../context/AuthContext'
import { useStudy } from '../context/StudyContext'
import { useToast } from '../context/ToastContext'
import { formatCurrency } from '../data/seedData'

export default function SpaceDetailsPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { isAuthenticated } = useAuth()
  const { getSpaceById, getReviewsForSpace, recordRecentlyViewed, addReview } = useStudy()
  const { showToast } = useToast()

  const space = getSpaceById(id)
  const spaceReviews = getReviewsForSpace(id)

  const [activeImage, setActiveImage] = useState(0)
  const [rating, setRating] = useState(5)
  const [comment, setComment] = useState('')
  const [reviewError, setReviewError] = useState('')

  useEffect(() => {
    if (space?._id) {
      recordRecentlyViewed(space._id)
      setActiveImage(0)
    }
  }, [space?._id, recordRecentlyViewed])

  if (!space) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24 text-center">
        <h1 className="text-2xl font-bold text-[#0B1F3A]">Study space not found</h1>
        <Link
          to="/explore"
          className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#0B1F3A] px-5 py-2.5 text-sm font-bold text-white"
        >
          <FiArrowLeft className="h-4 w-4" /> Back to Explore
        </Link>
      </div>
    )
  }

  const images = space.images?.length ? space.images : []
  const soldOut = space.availableSeats <= 0

  const handleSubmitReview = async (e) => {
    e.preventDefault()
    if (!isAuthenticated) {
      showToast('Please log in to post a review.', 'info')
      navigate('/login', { state: { from: `/spaces/${space._id}` } })
      return
    }
    if (comment.trim().length < 8) {
      setReviewError('Please write at least 8 characters about your experience.')
      return
    }
    setReviewError('')
    const res = await addReview(space._id, rating, comment)
    if (res.ok) {
      setComment('')
      setRating(5)
      showToast('Thank you! Your review has been published.', 'success')
    } else {
      setReviewError(res.message || 'Unable to submit review.')
    }
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <Link
        to="/explore"
        className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-slate-600 transition hover:text-[#6D28D9]"
      >
        <FiArrowLeft className="h-4 w-4" /> Back to Explore Spaces
      </Link>

      {/* Gallery + Summary Header */}
      <div className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <div className="overflow-hidden rounded-[2rem] border border-slate-200 bg-slate-100 shadow-lg">
            <img
              src={images[activeImage]}
              alt={space.name}
              className="h-[340px] w-full object-cover sm:h-[440px]"
            />
          </div>

          {images.length > 1 && (
            <div className="mt-4 grid grid-cols-3 gap-3">
              {images.map((img, idx) => (
                <button
                  key={img}
                  type="button"
                  onClick={() => setActiveImage(idx)}
                  className={`overflow-hidden rounded-2xl border-2 transition ${
                    activeImage === idx
                      ? 'border-[#6D28D9] ring-2 ring-[#6D28D9]/25'
                      : 'border-transparent opacity-75 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt={`${space.name} view ${idx + 1}`} className="h-24 w-full object-cover sm:h-28" />
                </button>
              ))}
            </div>
          )}

          {/* Description & Facilities */}
          <div className="mt-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-[#0B1F3A] px-3 py-1 text-xs font-bold text-white">
                {space.category}
              </span>
              <span
                className={`rounded-full px-3 py-1 text-xs font-bold ${
                  soldOut
                    ? 'bg-rose-100 text-rose-700'
                    : 'bg-emerald-100 text-emerald-700'
                }`}
              >
                {soldOut ? 'Currently Full' : `${space.availableSeats} Seats Available`}
              </span>
            </div>

            <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0B1F3A]">
              {space.name}
            </h1>

            <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-600">
              <RatingStars rating={space.rating} count={space.reviewCount} size="md" />
              <span className="inline-flex items-center gap-1.5">
                <FiClock className="h-4 w-4 text-[#6D28D9]" /> {space.openingHours}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <FiUsers className="h-4 w-4 text-[#06B6D4]" /> {space.totalSeats} total desks
              </span>
            </div>

            <p className="mt-3 flex items-start gap-2 text-sm text-slate-600">
              <FiMapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#6D28D9]" />
              <span>{space.address}</span>
            </p>

            <hr className="my-6 border-slate-100" />

            <h2 className="text-lg font-bold text-[#0B1F3A]">About this Study Space</h2>
            <p className="mt-2.5 leading-relaxed text-slate-600">{space.description}</p>

            <h2 className="mt-7 text-lg font-bold text-[#0B1F3A]">Facilities &amp; Amenities</h2>
            <div className="mt-3 flex flex-wrap gap-2.5">
              {space.facilities?.map((facility) => (
                <FacilityBadge key={facility} name={facility} />
              ))}
            </div>
          </div>

          {/* Interactive Map */}
          <div className="mt-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-bold text-[#0B1F3A]">Location on Map</h2>
              <span className="text-xs font-semibold text-slate-500">
                {space.distance} km from city center
              </span>
            </div>
            <SpaceMap
              spaces={[space]}
              selectedId={space._id}
              height="320px"
              zoom={14}
              center={[space.latitude, space.longitude]}
            />
          </div>

          {/* Reviews */}
          <div className="mt-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <div className="flex items-center justify-between">
              <h2 className="flex items-center gap-2 text-lg font-bold text-[#0B1F3A]">
                <FiMessageSquare className="h-5 w-5 text-[#6D28D9]" />
                Student Reviews ({spaceReviews.length})
              </h2>
              <RatingStars rating={space.rating} />
            </div>

            <form onSubmit={handleSubmitReview} className="mt-5 rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label className="text-sm font-bold text-[#0B1F3A]">Leave a review</label>
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((num) => (
                    <button
                      key={num}
                      type="button"
                      onClick={() => setRating(num)}
                      className="p-0.5"
                      aria-label={`Rate ${num} stars`}
                    >
                      <FiStar
                        className={`h-5 w-5 transition ${
                          num <= rating
                            ? 'fill-amber-400 text-amber-400'
                            : 'text-slate-300'
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>
              <textarea
                rows={3}
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Share what you liked about the noise level, chairs, Wi-Fi, or AC..."
                className="mt-3 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm focus:border-[#6D28D9] focus:outline-none focus:ring-2 focus:ring-[#6D28D9]/20"
              />
              {reviewError && <p className="mt-1.5 text-xs font-medium text-rose-600">{reviewError}</p>}
              <button
                type="submit"
                className="mt-3 inline-flex items-center gap-2 rounded-xl bg-[#0B1F3A] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#6D28D9]"
              >
                <FiSend className="h-3.5 w-3.5" /> Post Review
              </button>
            </form>

            <div className="mt-6 space-y-4">
              {spaceReviews.length === 0 ? (
                <p className="text-sm text-slate-500">No reviews yet. Be the first student to share your feedback!</p>
              ) : (
                spaceReviews.map((rev) => (
                  <div key={rev._id} className="rounded-2xl border border-slate-100 bg-slate-50/70 p-4">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-[#0B1F3A] to-[#6D28D9] text-xs font-bold text-white">
                          {rev.userName?.charAt(0).toUpperCase()}
                        </span>
                        <div>
                          <p className="text-sm font-bold text-[#0B1F3A]">{rev.userName}</p>
                          <p className="text-[11px] text-slate-400">
                            {new Date(rev.createdAt).toLocaleDateString('en-IN', {
                              day: 'numeric',
                              month: 'short',
                              year: 'numeric',
                            })}
                          </p>
                        </div>
                      </div>
                      <RatingStars rating={rev.rating} showValue={false} />
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600">{rev.comment}</p>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Sticky Pricing & Booking Sidebar */}
        <div className="lg:col-span-4">
          <div className="sticky top-24 space-y-5">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-navy-900/5">
              <p className="text-xs font-bold uppercase tracking-wider text-[#6D28D9]">
                Price Details
              </p>
              <div className="mt-2 flex items-baseline gap-1.5">
                <span className="text-4xl font-extrabold text-[#0B1F3A]">
                  {formatCurrency(space.pricePerHour)}
                </span>
                <span className="text-sm font-medium text-slate-500">/ hour</span>
              </div>

              <div className="mt-5 space-y-2.5 rounded-2xl bg-slate-50 p-4 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-slate-600">Hourly Rate</span>
                  <span className="font-bold text-[#0B1F3A]">{formatCurrency(space.pricePerHour)}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-600">Full Day Pass (12h)</span>
                  <span className="font-bold text-[#0B1F3A]">{formatCurrency(space.pricePerDay || space.pricePerHour * 7)}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-600">Monthly Pass</span>
                  <span className="font-bold text-[#6D28D9]">{formatCurrency(space.pricePerMonth || space.pricePerHour * 70)}</span>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm">
                <span className="font-medium text-slate-600">Available Seats</span>
                <span className={`font-extrabold ${soldOut ? 'text-rose-600' : 'text-emerald-600'}`}>
                  {space.availableSeats} / {space.totalSeats}
                </span>
              </div>

              <button
                type="button"
                disabled={soldOut}
                onClick={() => navigate(`/book/${space._id}`)}
                className={`mt-5 flex w-full items-center justify-center gap-2 rounded-2xl px-5 py-3.5 text-sm font-bold transition ${
                  soldOut
                    ? 'cursor-not-allowed bg-slate-200 text-slate-500'
                    : 'bg-gradient-to-r from-[#0B1F3A] via-[#6D28D9] to-[#06B6D4] text-white shadow-lg shadow-purple-900/20 hover:opacity-95'
                }`}
              >
                <span>{soldOut ? 'All Seats Occupied' : 'Select Seat & Book Now'}</span>
                {!soldOut && <FiArrowRight className="h-4 w-4" />}
              </button>

              <p className="mt-3 text-center text-xs text-slate-500">
                Free cancellation before your slot begins · Zero hidden fees
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
