import { FiCheck } from 'react-icons/fi'
import { generateSeatLabels } from '../data/seedData'

export default function SeatSelector({
  totalSeats = 24,
  bookedSeats = [],
  selectedSeat,
  onSelect,
  disabledAll = false,
}) {
  const labels = generateSeatLabels(totalSeats)

  return (
    <div className="rounded-3xl border border-slate-200 bg-slate-50/70 p-5 sm:p-6">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-base font-bold text-[#0B1F3A]">Interactive Seat Map</h3>
          <p className="text-xs text-slate-500">Pick an available desk for your selected time slot</p>
        </div>
        <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-slate-600">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-3.5 w-3.5 rounded border border-slate-300 bg-white" /> Available
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-3.5 w-3.5 rounded bg-gradient-to-br from-[#6D28D9] to-[#06B6D4]" /> Selected
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-3.5 w-3.5 rounded bg-slate-300" /> Reserved
          </span>
        </div>
      </div>

      {/* Window / quiet zone indicator */}
      <div className="mb-5 flex items-center justify-center rounded-xl bg-gradient-to-r from-cyan-50 via-purple-50 to-cyan-50 py-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[#0B1F3A] border border-cyan-200/70">
        Quiet Window Zone · Natural Daylight
      </div>

      <div className="grid grid-cols-4 gap-2.5 sm:grid-cols-6 sm:gap-3">
        {labels.map((label) => {
          const isBooked = disabledAll || bookedSeats.includes(label)
          const isSelected = selectedSeat === label

          return (
            <button
              key={label}
              type="button"
              disabled={isBooked}
              onClick={() => onSelect(label)}
              className={`group relative flex h-14 flex-col items-center justify-center rounded-2xl border text-sm font-bold transition-all duration-200 ${
                isBooked
                  ? 'cursor-not-allowed border-slate-200 bg-slate-200/80 text-slate-400 line-through'
                  : isSelected
                    ? 'scale-105 border-transparent bg-gradient-to-br from-[#6D28D9] to-[#06B6D4] text-white shadow-lg shadow-purple-700/25'
                    : 'border-slate-200 bg-white text-[#0B1F3A] shadow-sm hover:-translate-y-0.5 hover:border-[#6D28D9] hover:text-[#6D28D9] hover:shadow-md'
              }`}
              aria-label={`Seat ${label} ${isBooked ? 'reserved' : isSelected ? 'selected' : 'available'}`}
            >
              <span>{label}</span>
              <span
                className={`mt-0.5 h-1 w-6 rounded-full ${
                  isBooked
                    ? 'bg-slate-300'
                    : isSelected
                      ? 'bg-cyan-200'
                      : 'bg-slate-200 group-hover:bg-[#6D28D9]/40'
                }`}
              />
              {isSelected && (
                <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-[#0B1F3A] text-cyan-300 shadow">
                  <FiCheck className="h-3 w-3" />
                </span>
              )}
            </button>
          )
        })}
      </div>

      <div className="mt-5 flex items-center justify-between text-xs text-slate-500">
        <span>Entrance &amp; Drinking Water Station ↓</span>
        <span>
          {Math.max(0, labels.length - bookedSeats.length)} of {labels.length} desks open for this slot
        </span>
      </div>
    </div>
  )
}
