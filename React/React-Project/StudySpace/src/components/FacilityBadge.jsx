import {
  FiDroplet,
  FiShield,
  FiVolumeX,
  FiWifi,
  FiWind,
  FiZap,
} from 'react-icons/fi'
import { FaCarSide } from 'react-icons/fa'

const FACILITY_META = {
  'Free Wi-Fi': { icon: FiWifi, color: 'text-cyan-700 bg-cyan-50 border-cyan-100' },
  'Air Conditioning': { icon: FiWind, color: 'text-sky-700 bg-sky-50 border-sky-100' },
  'Charging Points': { icon: FiZap, color: 'text-amber-700 bg-amber-50 border-amber-100' },
  'Drinking Water': { icon: FiDroplet, color: 'text-blue-700 bg-blue-50 border-blue-100' },
  'Silent Zone': { icon: FiVolumeX, color: 'text-purple-700 bg-purple-50 border-purple-100' },
  Parking: { icon: FaCarSide, color: 'text-slate-700 bg-slate-100 border-slate-200' },
  CCTV: { icon: FiShield, color: 'text-emerald-700 bg-emerald-50 border-emerald-100' },
}

export default function FacilityBadge({ name, compact = false }) {
  const meta = FACILITY_META[name] || {
    icon: FiWifi,
    color: 'text-slate-700 bg-slate-100 border-slate-200',
  }
  const Icon = meta.icon

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border font-medium ${meta.color} ${
        compact ? 'px-2.5 py-0.5 text-[11px]' : 'px-3 py-1.5 text-xs'
      }`}
    >
      <Icon className={compact ? 'h-3 w-3 shrink-0' : 'h-3.5 w-3.5 shrink-0'} />
      <span>{name}</span>
    </span>
  )
}
