import { Link } from 'react-router-dom'
import { FiArrowRight, FiClock, FiMapPin, FiUsers } from 'react-icons/fi'
import { formatCurrency } from '../data/seedData'
import FacilityBadge from './FacilityBadge'
import RatingStars from './RatingStars'

export default function SpaceCard({ space }) {
  const soldOut = space.availableSeats <= 0
  const lowSeats = space.availableSeats > 0 && space.availableSeats <= 5

  return (
    <article className="card-elevated group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200/80 bg-white">
      <div className="relative h-52 overflow-hidden bg-slate-100">
        <img
          src={space.images?.[0]}
          alt={space.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F3A]/75 via-[#0B1F3A]/15 to-transparent" />

        <div className="absolute left-3.5 top-3.5 flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-[#0B1F3A]/85 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur">
            {space.category || 'Study Room'}
          </span>
          {soldOut ? (
            <span className="rounded-full bg-rose-600 px-3 py-1 text-[11px] font-semibold text-white shadow">
              Full
            </span>
          ) : lowSeats ? (
            <span className="rounded-full bg-amber-500 px-3 py-1 text-[11px] font-semibold text-white shadow">
              Filling Fast
            </span>
          ) : (
            <span className="rounded-full bg-emerald-500/95 px-3 py-1 text-[11px] font-semibold text-white shadow">
              Available
            </span>
          )}
        </div>

        <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-end justify-between text-white">
          <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-1 text-xs font-medium backdrop-blur-md">
            <FiMapPin className="h-3.5 w-3.5 text-cyan-300" />
            {space.area} · {space.distance} km
          </span>
          <span className="rounded-xl bg-white/95 px-2.5 py-1 text-sm font-extrabold text-[#0B1F3A] shadow">
            {formatCurrency(space.pricePerHour)}
            <span className="text-[10px] font-semibold text-slate-500">/hr</span>
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-2">
          <Link
            to={`/spaces/${space._id}`}
            className="text-lg font-bold leading-snug text-[#0B1F3A] transition hover:text-[#6D28D9]"
          >
            {space.name}
          </Link>
        </div>

        <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
          <RatingStars rating={space.rating} count={space.reviewCount} />
          <span
            className={`inline-flex items-center gap-1.5 text-xs font-semibold ${
              soldOut ? 'text-rose-600' : lowSeats ? 'text-amber-600' : 'text-emerald-600'
            }`}
          >
            <FiUsers className="h-3.5 w-3.5" />
            {space.availableSeats}/{space.totalSeats} seats open
          </span>
        </div>

        <p className="mt-2 flex items-center gap-1.5 text-xs text-slate-500">
          <FiClock className="h-3.5 w-3.5 shrink-0 text-[#6D28D9]" />
          <span className="truncate">{space.openingHours}</span>
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {space.facilities?.slice(0, 3).map((facility) => (
            <FacilityBadge key={facility} name={facility} compact />
          ))}
          {space.facilities?.length > 3 && (
            <span className="inline-flex items-center rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600">
              +{space.facilities.length - 3} more
            </span>
          )}
        </div>

        <div className="mt-5 grid grid-cols-2 gap-2.5 pt-3 border-t border-slate-100 mt-auto">
          <Link
            to={`/spaces/${space._id}`}
            className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm font-semibold text-[#0B1F3A] transition hover:border-[#6D28D9] hover:bg-purple-50 hover:text-[#6D28D9]"
          >
            View Details
          </Link>
          <Link
            to={soldOut ? `/spaces/${space._id}` : `/book/${space._id}`}
            className={`inline-flex items-center justify-center gap-1.5 rounded-xl px-3 py-2.5 text-sm font-semibold transition ${
              soldOut
                ? 'cursor-not-allowed bg-slate-200 text-slate-500'
                : 'bg-gradient-to-r from-[#0B1F3A] to-[#6D28D9] text-white shadow-md shadow-purple-900/15 hover:from-[#163A66] hover:to-[#7C3AED]'
            }`}
          >
            <span>{soldOut ? 'Full' : 'Book Now'}</span>
            {!soldOut && <FiArrowRight className="h-3.5 w-3.5" />}
          </Link>
        </div>
      </div>
    </article>
  )
}
