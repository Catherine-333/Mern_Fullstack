import { Link } from 'react-router-dom'
import { FiArrowRight, FiAward, FiHeart, FiShield, FiUsers } from 'react-icons/fi'

export default function AboutPage() {
  return (
    <div>
      <section className="hero-mesh py-16 text-white sm:py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <span className="inline-flex rounded-full border border-purple-300/30 bg-purple-400/15 px-4 py-1 text-xs font-bold uppercase tracking-widest text-purple-200">
            About StudySpace
          </span>
          <h1 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl">
            Every student deserves a quiet desk to chase big dreams
          </h1>
          <p className="mt-4 text-base text-slate-300 sm:text-lg">
            We built StudySpace because thousands of determined learners live in noisy homes, crowded hostels, or lack reliable study routines. We make finding quiet, affordable libraries effortless.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl font-extrabold text-[#0B1F3A]">Our Mission</h2>
            <p className="mt-4 leading-relaxed text-slate-600">
              Preparing for UPSC, GATE, NEET, JEE, CA, or building a software engineering career requires uninterrupted focus. Yet finding a verified reading room with good Wi-Fi, proper seating, and fair pricing used to rely on guesswork and word of mouth.
            </p>
            <p className="mt-4 leading-relaxed text-slate-600">
              StudySpace digitizes neighborhood libraries, silent reading halls, and co-study lounges into one trusted SaaS platform—pairing real-time seat reservations with a personal study schedule builder so students stay consistent day after day.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to="/explore"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#0B1F3A] to-[#6D28D9] px-5 py-3 text-sm font-bold text-white shadow-md hover:opacity-95"
              >
                Explore Study Spaces <FiArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/register"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-[#0B1F3A] hover:border-[#6D28D9]"
              >
                Create Free Account
              </Link>
            </div>
          </div>

          <div className="overflow-hidden rounded-[2rem] shadow-xl">
            <img
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=85"
              alt="Students collaborating peacefully"
              className="h-[360px] w-full object-cover"
            />
          </div>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: FiShield, title: 'Verified Quality', desc: 'Every space is checked for cleanliness, noise control, safety, and power backup.' },
            { icon: FiUsers, title: 'Student-First Pricing', desc: 'Transparent hourly, daily, and monthly rates with zero hidden platform surprises.' },
            { icon: FiAward, title: 'Focus Built-In', desc: 'Integrated timetable & Pomodoro timer helps students turn hours into results.' },
            { icon: FiHeart, title: 'Local Empowerment', desc: 'We help independent reading halls reach more students and fill idle desks.' },
          ].map((val) => {
            const Icon = val.icon
            return (
              <div key={val.title} className="card-elevated rounded-3xl border border-slate-200 bg-white p-6">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-cyan-50 text-cyan-600">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-lg font-bold text-[#0B1F3A]">{val.title}</h3>
                <p className="mt-2 text-sm text-slate-600">{val.desc}</p>
              </div>
            )
          })}
        </div>
      </section>
    </div>
  )
}
