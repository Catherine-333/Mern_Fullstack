export default function LoadingSpinner({ label = 'Loading...' }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-16">
      <div className="relative h-12 w-12">
        <div className="absolute inset-0 rounded-full border-4 border-slate-200" />
        <div className="absolute inset-0 animate-spin rounded-full border-4 border-transparent border-t-[#6D28D9] border-r-[#06B6D4]" />
      </div>
      <p className="text-sm font-medium text-slate-600">{label}</p>
    </div>
  )
}
