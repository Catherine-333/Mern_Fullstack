import { Link } from 'react-router-dom'
import {
  FiArrowRight,
  FiCalendar,
  FiCheckCircle,
  FiCreditCard,
  FiMapPin,
  FiSearch,
  FiTarget,
} from 'react-icons/fi'

const STEPS = [
  {
    num: '01',
    title: 'Discover a Peaceful Spot Near You',
    desc: 'Search by neighborhood, compare hourly/daily/monthly rates, check Wi-Fi, AC, silent zones, and inspect the exact location on our interactive OpenStreetMap.',
    icon: FiSearch,
  },
  {
    num: '02',
    title: 'Pick Your Time Slot & Exact Desk',
    desc: 'Select your date, start time, and duration. Our live seat selector automatically blocks already-reserved desks so double booking never happens.',
    icon: FiMapPin,
  },
  {
    num: '03',
    title: 'Confirm Instantly with Flexible Demo Pay',
    desc: 'Review your transparent price breakdown, choose UPI, Debit Card, or Credit Card in our checkout screen, and receive an instant booking confirmation receipt.',
    icon: FiCreditCard,
  },
  {
    num: '04',
    title: 'Organize Your Study Timetable',
    desc: 'Open your Study Planner inside the dashboard to divide subjects into focused blocks, link sessions to your booked room, and track progress using the built-in timer.',
    icon: FiCalendar,
  },
]

const ROUTINE_GUIDE = [
  { block: '06:30 – 08:30', label: 'Hardest Concept / Core Subject', mode: 'Deep Work (50/10)', color: 'bg-purple-50 border-purple-200 text-purple-900' },
  { block: '09:00 – 11:00', label: 'Mock Test / Problem Solving', mode: 'Timed Simulation', color: 'bg-cyan-50 border-cyan-200 text-cyan-900' },
  { block: '11:30 – 13:00', label: 'Notes & Weak-Area Analysis', mode: 'Active Recall', color: 'bg-emerald-50 border-emerald-200 text-emerald-900' },
  { block: '15:00 – 17:00', label: 'Reading & Flashcards', mode: 'Pomodoro (25/5)', color: 'bg-amber-50 border-amber-200 text-amber-900' },
]

export default function HowItWorksPage() {
  return (
    <div>
      <section className="hero-mesh py-16 text-white sm:py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <span className="inline-flex rounded-full border border-cyan-300/30 bg-cyan-400/10 px-4 py-1 text-xs font-bold uppercase tracking-widest text-cyan-200">
            How StudySpace Works
          </span>
          <h1 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl">
            Study smarter with a calm space &amp; clear schedule
          </h1>
          <p className="mt-4 text-base text-slate-300 sm:text-lg">
            Whether you are preparing for competitive exams, college finals, or coding interviews, StudySpace combines seat booking with structured daily planning.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2">
          {STEPS.map((step) => {
            const Icon = step.icon
            return (
              <div
                key={step.num}
                className="card-elevated rounded-3xl border border-slate-200 bg-white p-7"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#0B1F3A] to-[#6D28D9] text-white shadow-md">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="text-3xl font-extrabold text-slate-200">{step.num}</span>
                </div>
                <h2 className="mt-5 text-xl font-bold text-[#0B1F3A]">{step.title}</h2>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{step.desc}</p>
              </div>
            )
          })}
        </div>

        {/* Recommended study split */}
        <div className="mt-16 rounded-[2rem] border border-slate-200 bg-white p-7 shadow-sm sm:p-10">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#6D28D9]">
                <FiTarget className="h-4 w-4" /> Sample Daily Study Blueprint
              </span>
              <h2 className="mt-2 text-2xl font-extrabold text-[#0B1F3A] sm:text-3xl">
                How to separate your study blocks for maximum retention
              </h2>
            </div>
            <Link
              to="/study-planner"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#0B1F3A] to-[#6D28D9] px-5 py-2.5 text-sm font-bold text-white shadow-sm hover:opacity-95"
            >
              Try Study Planner <FiArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {ROUTINE_GUIDE.map((item) => (
              <div key={item.block} className={`rounded-2xl border p-5 ${item.color}`}>
                <p className="text-xs font-extrabold uppercase tracking-wider opacity-80">
                  {item.block}
                </p>
                <p className="mt-2 text-base font-bold">{item.label}</p>
                <p className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold">
                  <FiCheckCircle className="h-3.5 w-3.5" /> {item.mode}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
