import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { FiArrowRight, FiMapPin, FiSearch, FiUsers } from 'react-icons/fi'
import RatingStars from '../components/RatingStars'
import SpaceMap from '../components/SpaceMap'
import { useStudy } from '../context/StudyContext'
import { formatCurrency } from '../data/seedData'

export default function MapPage() {
  const { spaces } = useStudy()
  const [query, setQuery] = useState('')
  const [selectedId, setSelectedId] = useState(spaces[0]?._id || null)

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return spaces
    return spaces.filter(
      (s) =>
        s.name.toLowerCase().includes(q) ||
        s.area?.toLowerCase().includes(q) ||
        s.address.toLowerCase().includes(q)
    )
  }, [spaces, query])

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#06B6D4]">
            Interactive OpenStreetMap
          </p>
          <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-[#0B1F3A]">
            Locate Study Spaces Near You
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Click any price pin on the map or select a library from the sidebar to preview seats and details.
          </p>
        </div>

        <div className="relative w-full sm:w-80">
          <FiSearch className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search area or library..."
            className="w-full rounded-2xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm font-medium shadow-sm focus:border-[#6D28D9] focus:outline-none focus:ring-2 focus:ring-[#6D28D9]/20"
          />
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Sidebar List */}
        <div className="flex max-h-[600px] flex-col gap-3 overflow-y-auto pr-1 lg:col-span-4">
          {filtered.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500">
              No locations found for “{query}”.
            </div>
          ) : (
            filtered.map((space) => {
              const active = selectedId === space._id
              return (
                <div
                  key={space._id}
                  onClick={() => setSelectedId(space._id)}
                  className={`cursor-pointer rounded-2xl border p-4 transition ${
                    active
                      ? 'border-[#6D28D9] bg-purple-50/70 shadow-md'
                      : 'border-slate-200 bg-white hover:border-cyan-400 hover:shadow-sm'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-sm font-bold text-[#0B1F3A]">{space.name}</h3>
                    <span className="shrink-0 rounded-lg bg-[#0B1F3A] px-2 py-0.5 text-xs font-bold text-white">
                      {formatCurrency(space.pricePerHour)}/h
                    </span>
                  </div>
                  <p className="mt-1 flex items-center gap-1 text-xs text-slate-500">
                    <FiMapPin className="h-3 w-3 shrink-0 text-[#06B6D4]" />
                    <span className="truncate">{space.address}</span>
                  </p>
                  <div className="mt-3 flex items-center justify-between">
                    <RatingStars rating={space.rating} size="sm" />
                    <span
                      className={`inline-flex items-center gap-1 text-xs font-semibold ${
                        space.availableSeats > 0 ? 'text-emerald-600' : 'text-rose-600'
                      }`}
                    >
                      <FiUsers className="h-3.5 w-3.5" />
                      {space.availableSeats > 0 ? `${space.availableSeats} open` : 'Full'}
                    </span>
                  </div>
                  <div className="mt-3 flex justify-end">
                    <Link
                      to={`/spaces/${space._id}`}
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1 text-xs font-bold text-[#6D28D9] hover:underline"
                    >
                      View Details <FiArrowRight className="h-3 w-3" />
                    </Link>
                  </div>
                </div>
              )
            })
          )}
        </div>

        {/* Map */}
        <div className="lg:col-span-8">
          <SpaceMap
            spaces={filtered}
            selectedId={selectedId}
            onSelectSpace={(sp) => setSelectedId(sp._id)}
            height="600px"
          />
        </div>
      </div>
    </div>
  )
}
