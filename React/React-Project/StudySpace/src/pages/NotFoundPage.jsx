import { Link } from 'react-router-dom'
import { FiArrowLeft } from 'react-icons/fi'

export default function NotFoundPage() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-4 text-center">
      <p className="bg-gradient-to-r from-[#0B1F3A] via-[#6D28D9] to-[#06B6D4] bg-clip-text text-8xl font-extrabold text-transparent">
        404
      </p>
      <h1 className="mt-4 text-2xl font-bold text-[#0B1F3A] sm:text-3xl">
        This study room could not be found
      </h1>
      <p className="mt-2 max-w-md text-sm text-slate-600">
        The page you are looking for may have moved or does not exist. Let us take you back to explore quiet spaces.
      </p>
      <Link
        to="/"
        className="mt-6 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#0B1F3A] to-[#6D28D9] px-6 py-3 text-sm font-bold text-white shadow-md hover:opacity-95"
      >
        <FiArrowLeft className="h-4 w-4" /> Back to Home
      </Link>
    </div>
  )
}
