import { FiAlertCircle, FiCheckCircle, FiInfo, FiX } from 'react-icons/fi'
import { useToast } from '../context/ToastContext'

const STYLES = {
  success: {
    wrap: 'border-emerald-200 bg-emerald-50 text-emerald-900',
    icon: FiCheckCircle,
    iconColor: 'text-emerald-600',
  },
  error: {
    wrap: 'border-rose-200 bg-rose-50 text-rose-900',
    icon: FiAlertCircle,
    iconColor: 'text-rose-600',
  },
  info: {
    wrap: 'border-cyan-200 bg-cyan-50 text-[#0B1F3A]',
    icon: FiInfo,
    iconColor: 'text-cyan-600',
  },
}

export default function ToastContainer() {
  const { toasts, removeToast } = useToast()

  if (!toasts.length) return null

  return (
    <div className="fixed bottom-5 right-5 z-[100] flex w-full max-w-sm flex-col gap-2.5 px-4 sm:px-0">
      {toasts.map((toast) => {
        const style = STYLES[toast.type] || STYLES.info
        const Icon = style.icon
        return (
          <div
            key={toast.id}
            className={`flex items-start gap-3 rounded-2xl border px-4 py-3.5 shadow-xl backdrop-blur animate-fade-up ${style.wrap}`}
            role="status"
          >
            <Icon className={`mt-0.5 h-5 w-5 shrink-0 ${style.iconColor}`} />
            <p className="flex-1 text-sm font-medium leading-snug">{toast.message}</p>
            <button
              type="button"
              onClick={() => removeToast(toast.id)}
              className="rounded-lg p-1 opacity-70 transition hover:opacity-100"
              aria-label="Dismiss notification"
            >
              <FiX className="h-4 w-4" />
            </button>
          </div>
        )
      })}
    </div>
  )
}
