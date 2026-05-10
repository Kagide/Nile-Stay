import { ShieldCheck } from 'lucide-react'

/**
 * VerifiedBadge — shown on property cards and detail pages
 * for properties that have passed StaySS verification.
 *
 * @param {'sm'|'md'|'lg'} size - visual size variant
 */
export default function VerifiedBadge({ size = 'sm' }) {
  const sizes = {
    sm: { icon: 12, text: 'text-xs', px: 'px-2 py-0.5', gap: 'gap-1' },
    md: { icon: 14, text: 'text-sm', px: 'px-3 py-1',   gap: 'gap-1.5' },
    lg: { icon: 16, text: 'text-sm', px: 'px-3 py-1.5', gap: 'gap-2' },
  }

  const s = sizes[size]

  return (
    <span className={`inline-flex items-center ${s.gap} ${s.px} rounded-full
                      bg-emerald-50 text-emerald-700 border border-emerald-200 font-body font-medium ${s.text}`}>
      <ShieldCheck size={s.icon} className="shrink-0" />
      Verified
    </span>
  )
}
