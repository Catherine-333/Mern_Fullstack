import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  FiArrowRight,
  FiCalendar,
  FiCheckCircle,
  FiClock,
  FiMapPin,
  FiSearch,
  FiShield,
  FiStar,
  FiTrendingUp,
  FiZap,
} from 'react-icons/fi'
import SpaceCard from '../components/SpaceCard'
import { useStudy } from '../context/StudyContext'

export default function LandingPage() {
  const { spaces } = useStudy()
  const navigate = useNavigate()
  const [locationQuery, setLocationQuery] = useState('')
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10))

  const featuredSpaces = spaces.slice(0, 3)
  const totalSeatsOpen = spaces.reduce((sum, s) => sum + Number(s.availableSeats || 0), 0)

  const handleSearch = (e) => {
    e.preventDefault()
    const params = new URLSearchParams()
    if (locationQuery.trim()) params.set('q', locationQuery.trim())
    if (date) params.set('date', date)
    navigate(`/explore?${params.toString()}`)
  }

  return (
    <div className="overflow-hidden">
      {/* HERO SECTION */}
      <section className="hero-mesh relative pb-20 pt-14 text-white sm:pb-24 sm:pt-20">
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:48px_48px]" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            {/* Left Copy + Search */}
            <div className="lg:col-span-7 animate-fade-up">
              <div className="inline-flex items-center gap-2 rounded-full border border-cyan-300/30 bg-cyan-400/10 px-4 py-1.5 text-xs font-semibold text-cyan-200 backdrop-blur">
                <span className="h-2 w-2 rounded-full bg-cyan-300 animate-pulse" />
                {totalSeatsOpen}+ quiet study seats available right now
              </div>

              <h1 className="mt-6 text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
                Find Your Perfect{' '}
                <span className="bg-gradient-to-r from-cyan-300 via-sky-200 to-purple-300 bg-clip-text text-transparent">
                  Study Space
                </span>
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
                Discover peaceful libraries and study rooms near you. Compare hourly, daily, and monthly plans, reserve your exact desk, and build a distraction-free study schedule.
              </p>

              {/* Search Bar */}
              <form
                onSubmit={handleSearch}
                className="mt-8 rounded-3xl border border-white/15 bg-white p-2.5 shadow-2xl shadow-navy-950/40 sm:p-3"
              >
                <div className="grid gap-2 sm:grid-cols-12 sm:items-center">
                  <div className="relative sm:col-span-5">
                    <FiMapPin className="absolute left-3.5 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-[#6D28D9]" />
                    <input
                      type="text"
                      value={locationQuery}
                      onChange={(e) => setLocationQuery(e.target.value)}
                      placeholder="Area or library (e.g. Anna Nagar)"
                      className="w-full rounded-2xl bg-slate-50 py-3 pl-10 pr-3 text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#6D28D9]/40"
                    />
                  </div>
                  <div className="relative sm:col-span-4">
                    <FiCalendar className="absolute left-3.5 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-[#06B6D4]" />
                    <input
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full rounded-2xl bg-slate-50 py-3 pl-10 pr-3 text-sm font-medium text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#06B6D4]/40"
                    />
                  </div>
                  <div className="sm:col-span-3">
                    <button
                      type="submit"
                      className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#0B1F3A] via-[#6D28D9] to-[#06B6D4] px-5 py-3 text-sm font-bold text-white shadow-lg shadow-purple-700/25 transition hover:opacity-95"
                    >
                      <FiSearch className="h-4 w-4" />
                      <span>Search</span>
                    </button>
                  </div>
                </div>
              </form>

              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-slate-300 sm:text-sm">
                <span className="inline-flex items-center gap-1.5">
                  <FiCheckCircle className="h-4 w-4 text-cyan-300" /> Verified silent zones
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <FiCheckCircle className="h-4 w-4 text-cyan-300" /> Zero double booking
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <FiCheckCircle className="h-4 w-4 text-cyan-300" /> Built-in study planner
                </span>
              </div>
            </div>

            {/* Right Visual Showcase */}
            <div className="relative lg:col-span-5">
              <div className="relative overflow-hidden rounded-[2rem] border border-white/15 bg-white/5 p-2 shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=1000&q=85"
                  alt="Peaceful modern library study room"
                  className="h-[360px] w-full rounded-[1.5rem] object-cover sm:h-[420px]"
                />
                <div className="absolute inset-x-2 bottom-2 h-40 rounded-b-[1.5rem] bg-gradient-to-t from-[#061326]/90 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between text-white">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-widest text-cyan-300">
                      Most Booked Today
                    </p>
                    <p className="mt-0.5 text-lg font-extrabold">Athenaeum Silent Library</p>
                  </div>
                  <div className="rounded-xl bg-white/95 px-3 py-1.5 text-right text-[#0B1F3A] shadow">
                    <div className="flex items-center gap-1 text-xs font-extrabold">
                      <FiStar className="h-3.5 w-3.5 fill-amber-400 text-amber-400" /> 4.9
                    </div>
                    <p className="text-[10px] font-semibold text-slate-500">₹45/hr</p>
                  </div>
                </div>
              </div>

              {/* Floating metric pill */}
              <div className="animate-float-slow glass-panel absolute -left-4 top-8 hidden rounded-2xl px-4 py-3 text-white shadow-xl sm:block">
                <p className="text-[11px] font-semibold text-cyan-200">Live Seat Tracker</p>
                <p className="text-lg font-extrabold">100% Real-Time</p>
              </div>
            </div>
          </div>

          {/* Stats Row */}
          <div className="mt-16 grid grid-cols-2 gap-4 rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur sm:grid-cols-4">
            {[
              { label: 'Study Spaces Listed', value: `${spaces.length}+` },
              { label: 'Active Student Members', value: '12,400+' },
              { label: 'Average Space Rating', value: '4.8 / 5' },
              { label: 'Booking Success Rate', value: '99.4%' },
            ].map((stat) => (
              <div key={stat.label} className="text-center sm:text-left">
                <p className="text-2xl font-extrabold text-white sm:text-3xl">{stat.value}</p>
                <p className="mt-1 text-xs font-medium text-cyan-100/80 sm:text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED STUDY SPACES */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="inline-flex rounded-full bg-purple-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#6D28D9]">
              Featured Spaces
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0B1F3A] sm:text-4xl">
              Top-rated rooms for deep focus
            </h2>
            <p className="mt-2 max-w-2xl text-slate-600">
              Handpicked silent libraries, reading halls, and 24/7 co-study lofts with verified amenities.
            </p>
          </div>
          <Link
            to="/explore"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-bold text-[#0B1F3A] shadow-sm transition hover:border-[#6D28D9] hover:text-[#6D28D9]"
          >
            View all spaces <FiArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featuredSpaces.map((space) => (
            <SpaceCard key={space._id} space={space} />
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="border-y border-slate-200/80 bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex rounded-full bg-cyan-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-cyan-700">
              How It Works
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0B1F3A] sm:text-4xl">
              From noisy home to focused desk in 3 steps
            </h2>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              {
                step: '01',
                title: 'Search & Compare on Map',
                desc: 'Filter nearby libraries by distance, hourly/daily/monthly rates, silent zones, AC, and live open seats.',
                icon: FiMapPin,
                accent: 'from-[#0B1F3A] to-[#163A66]',
              },
              {
                step: '02',
                title: 'Reserve Your Exact Seat',
                desc: 'Pick your preferred desk from the interactive seat map. Smart conflict detection guarantees zero double bookings.',
                icon: FiZap,
                accent: 'from-[#6D28D9] to-[#8B5CF6]',
              },
              {
                step: '03',
                title: 'Schedule & Stay Consistent',
                desc: 'Use the built-in Study Planner and Focus Timer to divide topics into Pomodoro or deep-work study blocks.',
                icon: FiTrendingUp,
                accent: 'from-[#06B6D4] to-sky-500',
              },
            ].map((item) => {
              const Icon = item.icon
              return (
                <div
                  key={item.step}
                  className="card-elevated relative rounded-3xl border border-slate-200/80 bg-[#F8FAFC] p-7"
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-lg ${item.accent}`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="text-4xl font-extrabold text-slate-200">{item.step}</span>
                  </div>
                  <h3 className="mt-6 text-xl font-bold text-[#0B1F3A]">{item.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{item.desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* PRICE COMPARISON BANNER */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex rounded-full bg-purple-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#6D28D9]">
            Flexible Pricing
          </span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0B1F3A] sm:text-4xl">
            Plans built for every study schedule
          </h2>
          <p className="mt-2 text-slate-600">
            Pay only for what you need—drop in for a quick mock test or lock a monthly exam seat.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {[
            {
              tier: 'Hourly Pass',
              price: 'From ₹30',
              unit: '/ hour',
              desc: 'Ideal for quick revision sessions, mock tests, or quiet online classes.',
              features: ['Instant seat selection', 'High-speed Wi-Fi & charging', 'Free rescheduling before slot'],
              cta: 'Book Hourly',
              highlight: false,
            },
            {
              tier: 'Day Pass',
              price: 'From ₹180',
              unit: '/ full day',
              desc: 'Most popular for weekend marathons and intense exam prep days.',
              features: ['Up to 12 hours desk access', 'RO drinking water & AC', 'Priority quiet-zone seating'],
              cta: 'Explore Day Passes',
              highlight: true,
            },
            {
              tier: 'Monthly Pass',
              price: 'From ₹1,900',
              unit: '/ month',
              desc: 'Built for UPSC, NEET, JEE, GATE & CA aspirants who study daily.',
              features: ['Save up to 45% vs hourly', 'Consistent daily study routine', 'Dedicated locker option'],
              cta: 'View Monthly Spaces',
              highlight: false,
            },
          ].map((plan) => (
            <div
              key={plan.tier}
              className={`relative flex flex-col rounded-3xl p-7 transition ${
                plan.highlight
                  ? 'bg-gradient-to-br from-[#0B1F3A] via-[#172554] to-[#4C1D95] text-white shadow-2xl shadow-purple-900/25 lg:-translate-y-2'
                  : 'card-elevated border border-slate-200 bg-white text-slate-900'
              }`}
            >
              {plan.highlight && (
                <span className="absolute right-6 top-6 rounded-full bg-cyan-400/20 px-3 py-1 text-[11px] font-bold uppercase text-cyan-200 border border-cyan-300/30">
                  Most Popular
                </span>
              )}
              <h3 className="text-lg font-bold">{plan.tier}</h3>
              <div className="mt-4 flex items-baseline gap-1.5">
                <span className="text-4xl font-extrabold">{plan.price}</span>
                <span className={`text-sm ${plan.highlight ? 'text-cyan-200' : 'text-slate-500'}`}>
                  {plan.unit}
                </span>
              </div>
              <p className={`mt-3 text-sm ${plan.highlight ? 'text-slate-300' : 'text-slate-600'}`}>
                {plan.desc}
              </p>
              <ul className="mt-6 space-y-2.5 text-sm">
                {plan.features.map((feat) => (
                  <li key={feat} className="flex items-center gap-2">
                    <FiCheckCircle
                      className={`h-4 w-4 shrink-0 ${
                        plan.highlight ? 'text-cyan-300' : 'text-[#6D28D9]'
                      }`}
                    />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
              <Link
                to="/explore"
                className={`mt-8 inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-bold transition ${
                  plan.highlight
                    ? 'bg-cyan-400 text-[#0B1F3A] hover:bg-cyan-300'
                    : 'bg-slate-900 text-white hover:bg-[#6D28D9]'
                }`}
              >
                {plan.cta} <FiArrowRight className="h-4 w-4" />
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* STRUGGLE TO STUDY AT HOME? CTA */}
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="hero-mesh relative overflow-hidden rounded-[2.25rem] p-8 text-white shadow-2xl sm:p-12 lg:p-16">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1 text-xs font-semibold text-cyan-200">
                <FiClock className="h-3.5 w-3.5" /> Smart Study Scheduler Included
              </div>
              <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
                Struggling to focus or stick to a timetable?
              </h2>
              <p className="mt-3 max-w-2xl text-slate-300">
                Combine a peaceful booked desk with our built-in Study Planner &amp; Pomodoro Focus Timer. Separate your subjects, schedule realistic time blocks, and track daily completion—all in one place.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
              <Link
                to="/study-planner"
                className="inline-flex items-center gap-2 rounded-2xl bg-cyan-400 px-6 py-3.5 text-sm font-bold text-[#0B1F3A] shadow-lg transition hover:bg-cyan-300"
              >
                Open Study Planner <FiArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/map"
                className="inline-flex items-center gap-2 rounded-2xl border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-bold text-white backdrop-blur transition hover:bg-white/20"
              >
                <FiShield className="h-4 w-4 text-cyan-300" /> View Map
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
