import { Link } from 'react-router-dom'

export default function Logo({ light = false, size = 'md' }) {
  const iconSize = size === 'sm' ? 'h-8 w-8' : 'h-10 w-10'
  const textSize = size === 'sm' ? 'text-lg' : 'text-xl'

  return (
    <Link to="/" className="group inline-flex items-center gap-2.5 focus:outline-none">
      <span
        className={`${iconSize} relative flex items-center justify-center rounded-xl bg-gradient-to-br from-[#0B1F3A] via-[#6D28D9] to-[#06B6D4] shadow-md shadow-purple-900/20 transition-transform duration-300 group-hover:scale-105`}
      >
        <svg viewBox="0 0 28 28" className="h-5 w-5" fill="none" aria-hidden="true">
          <path
            d="M4 7.5C4 6.1 5.1 5 6.5 5H12c1.7 0 3 1.3 3 3v14.5c0-1.1-.9-2-2-2H6.5C5.1 20.5 4 19.4 4 18V7.5Z"
            fill="#FFFFFF"
            fillOpacity="0.96"
          />
          <path
            d="M24 7.5C24 6.1 22.9 5 21.5 5H16c-1.7 0-3 1.3-3 3v14.5c0-1.1.9-2 2-2h6.5c1.4 0 2.5-1.1 2.5-2.5V7.5Z"
            fill="#22D3EE"
          />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`${textSize} font-extrabold tracking-tight ${
            light ? 'text-white' : 'text-[#0B1F3A]'
          }`}
        >
          Study<span className="bg-gradient-to-r from-[#6D28D9] to-[#06B6D4] bg-clip-text text-transparent">Space</span>
        </span>
        <span
          className={`mt-0.5 text-[10px] font-semibold uppercase tracking-[0.18em] ${
            light ? 'text-cyan-200/80' : 'text-slate-500'
          }`}
        >
          Focus &amp; Book
        </span>
      </span>
    </Link>
  )
}
