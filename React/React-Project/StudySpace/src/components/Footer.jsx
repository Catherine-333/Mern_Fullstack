import { Link } from 'react-router-dom'
import { FiMail, FiMapPin, FiPhone } from 'react-icons/fi'
import { useAuth } from '../context/AuthContext'
import Logo from './Logo'

export default function Footer() {
  const { apiMode } = useAuth()

  return (
    <footer className="bg-[#061326] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <Logo light />
            <p className="text-sm leading-relaxed text-slate-400">
              Helping students find distraction-free libraries, reserve desks with live availability, and plan focused daily study schedules.
            </p>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs">
              <span
                className={`h-2 w-2 rounded-full ${
                  apiMode === 'live' ? 'bg-emerald-400' : 'bg-cyan-400'
                }`}
              />
              <span className="text-slate-300">
                {apiMode === 'live' ? 'Live MongoDB API Connected' : 'Interactive Demo Mode (Local)'}
              </span>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-white">Platform</h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li><Link to="/explore" className="transition hover:text-cyan-300">Explore Study Spaces</Link></li>
              <li><Link to="/map" className="transition hover:text-cyan-300">Interactive Map</Link></li>
              <li><Link to="/how-it-works" className="transition hover:text-cyan-300">How It Works</Link></li>
              <li><Link to="/about" className="transition hover:text-cyan-300">About Us</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-white">Students</h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li><Link to="/dashboard" className="transition hover:text-cyan-300">User Dashboard</Link></li>
              <li><Link to="/my-bookings" className="transition hover:text-cyan-300">My Bookings</Link></li>
              <li><Link to="/study-planner" className="transition hover:text-cyan-300">Study Planner &amp; Timer</Link></li>
              <li><Link to="/admin" className="transition hover:text-cyan-300">Admin Console</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-white">Contact</h4>
            <ul className="mt-4 space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <FiMapPin className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                <span>Anna Nagar West, Chennai, Tamil Nadu 600040</span>
              </li>
              <li className="flex items-center gap-2.5">
                <FiPhone className="h-4 w-4 shrink-0 text-cyan-400" />
                <span>+91 98400 77880</span>
              </li>
              <li className="flex items-center gap-2.5">
                <FiMail className="h-4 w-4 shrink-0 text-cyan-400" />
                <span>hello@studyspace.app</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>&copy; {new Date().getFullYear()} StudySpace Platform. All rights reserved.</p>
          <p>Built with React, Vite, Tailwind CSS, Leaflet &amp; MERN Stack.</p>
        </div>
      </div>
    </footer>
  )
}
