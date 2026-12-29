import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { FiFilter, FiMap, FiRefreshCw, FiSearch, FiSliders } from 'react-icons/fi'
import LoadingSpinner from '../components/LoadingSpinner'
import SpaceCard from '../components/SpaceCard'
import { useStudy } from '../context/StudyContext'
import { ALL_FACILITIES } from '../data/seedData'
import { useDebounce } from '../hooks/useDebounce'

export default function ExplorePage() {
  const { spaces, loadingSpaces, error } = useStudy()
  const [searchParams] = useSearchParams()

  const [query, setQuery] = useState(searchParams.get('q') || '')
  const [maxPrice, setMaxPrice] = useState(100)
  const [onlyAvailable, setOnlyAvailable] = useState(false)
  const [minSeats, setMinSeats] = useState(0)
  const [selectedFacilities, setSelectedFacilities] = useState([])
  const [sortBy, setSortBy] = useState('recommended')
  const [showFilters, setShowFilters] = useState(true)

  const debouncedQuery = useDebounce(query, 200)

  const toggleFacility = (facility) => {
    setSelectedFacilities((prev) =>
      prev.includes(facility) ? prev.filter((f) => f !== facility) : [...prev, facility]
    )
  }

  const resetFilters = () => {
    setQuery('')
    setMaxPrice(100)
    setOnlyAvailable(false)
    setMinSeats(0)
    setSelectedFacilities([])
    setSortBy('recommended')
  }

  const filteredSpaces = useMemo(() => {
    const q = debouncedQuery.trim().toLowerCase()

    const list = spaces.filter((space) => {
      const matchesQuery =
        !q ||
        space.name.toLowerCase().includes(q) ||
        space.area?.toLowerCase().includes(q) ||
        space.address.toLowerCase().includes(q) ||
        space.category?.toLowerCase().includes(q)

      const matchesPrice = Number(space.pricePerHour) <= Number(maxPrice)
      const matchesAvail = !onlyAvailable || space.availableSeats > 0
      const matchesMinSeats = space.availableSeats >= Number(minSeats)
      const matchesFacilities = selectedFacilities.every((f) =>
        space.facilities?.includes(f)
      )

      return matchesQuery && matchesPrice && matchesAvail && matchesMinSeats && matchesFacilities
    })

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.pricePerHour - b.pricePerHour)
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.pricePerHour - a.pricePerHour)
    }
    if (sortBy === 'rating') {
      return [...list].sort((a, b) => b.rating - a.rating)
    }
    if (sortBy === 'seats') {
      return [...list].sort((a, b) => b.availableSeats - a.availableSeats)
    }
    return list
  }, [spaces, debouncedQuery, maxPrice, onlyAvailable, minSeats, selectedFacilities, sortBy])

  const activeFilterCount =
    (maxPrice < 100 ? 1 : 0) +
    (onlyAvailable ? 1 : 0) +
    (minSeats > 0 ? 1 : 0) +
    selectedFacilities.length

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#6D28D9]">
            Discover Libraries &amp; Reading Halls
          </p>
          <h1 className="mt-1.5 text-3xl font-extrabold tracking-tight text-[#0B1F3A] sm:text-4xl">
            Explore Study Spaces
          </h1>
          <p className="mt-1.5 text-sm text-slate-600">
            Showing <strong className="text-[#0B1F3A]">{filteredSpaces.length}</strong> of {spaces.length} verified study spaces
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => setShowFilters((v) => !v)}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-[#0B1F3A] shadow-sm transition hover:border-[#6D28D9] hover:text-[#6D28D9]"
          >
            <FiSliders className="h-4 w-4" />
            <span>Filters</span>
            {activeFilterCount > 0 && (
              <span className="rounded-full bg-[#6D28D9] px-2 py-0.5 text-[11px] font-bold text-white">
                {activeFilterCount}
              </span>
            )}
          </button>
          <Link
            to="/map"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#0B1F3A] to-[#6D28D9] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:opacity-95"
          >
            <FiMap className="h-4 w-4 text-cyan-300" />
            <span>Open Map View</span>
          </Link>
        </div>
      </div>

      {/* Search & Sort Bar */}
      <div className="mt-6 grid gap-3 rounded-3xl border border-slate-200 bg-white p-4 shadow-sm md:grid-cols-12">
        <div className="relative md:col-span-8">
          <FiSearch className="absolute left-4 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by library name, area (Anna Nagar, Adyar, Velachery), or category..."
            className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-3 pl-11 pr-4 text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:border-[#6D28D9] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#6D28D9]/20"
          />
        </div>
        <div className="md:col-span-4">
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            aria-label="Sort study spaces"
            className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-[#0B1F3A] focus:border-[#6D28D9] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#6D28D9]/20"
          >
            <option value="recommended">Sort: Recommended</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating">Highest Rated</option>
            <option value="seats">Most Seats Available</option>
          </select>
        </div>
      </div>

      {/* Filter Panel */}
      {showFilters && (
        <div className="mt-4 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm animate-fade-up">
          <div className="grid gap-6 lg:grid-cols-12">
            {/* Price Range */}
            <div className="lg:col-span-3">
              <div className="flex items-center justify-between text-sm font-bold text-[#0B1F3A]">
                <span>Max Price / Hour</span>
                <span className="rounded-lg bg-purple-50 px-2 py-0.5 text-[#6D28D9]">₹{maxPrice}</span>
              </div>
              <input
                type="range"
                min={30}
                max={100}
                step={5}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="mt-3 w-full accent-[#6D28D9]"
              />
              <div className="mt-1 flex justify-between text-[11px] text-slate-400">
                <span>₹30</span>
                <span>₹65</span>
                <span>₹100</span>
              </div>
            </div>

            {/* Availability */}
            <div className="lg:col-span-3">
              <p className="text-sm font-bold text-[#0B1F3A]">Seat Availability</p>
              <label className="mt-3 flex cursor-pointer items-center gap-2.5 text-sm text-slate-700">
                <input
                  type="checkbox"
                  checked={onlyAvailable}
                  onChange={(e) => setOnlyAvailable(e.target.checked)}
                  className="h-4 w-4 rounded accent-[#6D28D9]"
                />
                <span>Only show open spaces</span>
              </label>
              <div className="mt-3 flex items-center gap-2">
                <span className="text-xs font-medium text-slate-500">Min seats:</span>
                <select
                  value={minSeats}
                  onChange={(e) => setMinSeats(Number(e.target.value))}
                  className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-semibold text-[#0B1F3A]"
                >
                  <option value={0}>Any</option>
                  <option value={5}>5+ seats</option>
                  <option value={10}>10+ seats</option>
                  <option value={15}>15+ seats</option>
                </select>
              </div>
            </div>

            {/* Facilities */}
            <div className="lg:col-span-6">
              <div className="flex items-center justify-between">
                <p className="flex items-center gap-1.5 text-sm font-bold text-[#0B1F3A]">
                  <FiFilter className="h-4 w-4 text-[#06B6D4]" /> Facilities
                </p>
                {activeFilterCount > 0 && (
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-rose-600 hover:underline"
                  >
                    <FiRefreshCw className="h-3 w-3" /> Reset all
                  </button>
                )}
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {ALL_FACILITIES.map((facility) => {
                  const active = selectedFacilities.includes(facility)
                  return (
                    <button
                      key={facility}
                      type="button"
                      onClick={() => toggleFacility(facility)}
                      className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
                        active
                          ? 'border-[#6D28D9] bg-[#6D28D9] text-white shadow-sm'
                          : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-[#6D28D9]/50 hover:bg-purple-50'
                      }`}
                    >
                      {facility}
                    </button>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Results */}
      {error && (
        <div className="mt-6 rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm font-medium text-rose-700">
          {error}
        </div>
      )}

      {loadingSpaces ? (
        <LoadingSpinner label="Finding quiet study spaces..." />
      ) : filteredSpaces.length === 0 ? (
        <div className="mt-10 rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
          <p className="text-lg font-bold text-[#0B1F3A]">No study spaces match your filters</p>
          <p className="mt-2 text-sm text-slate-500">
            Try raising your max hourly price or clearing a few facility tags.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#0B1F3A] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#6D28D9]"
          >
            <FiRefreshCw className="h-4 w-4" /> Clear Filters
          </button>
        </div>
      ) : (
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredSpaces.map((space) => (
            <SpaceCard key={space._id} space={space} />
          ))}
        </div>
      )}
    </div>
  )
}
