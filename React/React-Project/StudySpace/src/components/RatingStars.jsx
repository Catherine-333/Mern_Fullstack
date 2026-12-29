import { FaRegStar, FaStar, FaStarHalfAlt } from 'react-icons/fa'

export default function RatingStars({ rating = 0, count, showValue = true, size = 'sm' }) {
  const numeric = Number(rating) || 0
  const iconClass = size === 'md' ? 'h-4 w-4' : 'h-3.5 w-3.5'

  return (
    <div className="inline-flex items-center gap-1.5">
      <div className="inline-flex items-center gap-0.5 text-amber-400" aria-label={`Rating ${numeric} out of 5`}>
        {[1, 2, 3, 4, 5].map((star) => {
          if (numeric >= star) return <FaStar key={star} className={iconClass} />
          if (numeric >= star - 0.5) return <FaStarHalfAlt key={star} className={iconClass} />
          return <FaRegStar key={star} className={`${iconClass} text-slate-300`} />
        })}
      </div>
      {showValue && (
        <span className="text-sm font-semibold text-slate-800">{numeric.toFixed(1)}</span>
      )}
      {typeof count === 'number' && (
        <span className="text-xs text-slate-500">({count})</span>
      )}
    </div>
  )
}
