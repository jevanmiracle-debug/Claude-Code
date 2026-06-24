type Status = 'new' | 'in-progress' | 'paid' | 'pending' | 'cancelled'

interface StatusBadgeProps {
  status: Status
}

const statusConfig: Record<Status, { label: string; bg: string; text: string }> = {
  new: { label: 'جديد', bg: 'rgba(25, 118, 210, 0.15)', text: '#0d47a1' },
  'in-progress': { label: 'قيد التنفيذ', bg: 'rgba(46, 125, 50, 0.15)', text: '#1b5e20' },
  paid: { label: 'مدفوع', bg: 'rgba(85, 139, 47, 0.15)', text: '#33691e' },
  pending: { label: 'معلّق', bg: 'rgba(230, 81, 0, 0.15)', text: '#bf360c' },
  cancelled: { label: 'ملغي', bg: 'rgba(117, 117, 117, 0.15)', text: '#424242' },
}

export default function StatusBadge({ status }: StatusBadgeProps) {
  const { label, bg, text } = statusConfig[status]
  return (
    <span
      className="inline-flex items-center rounded-full px-3 py-1 text-label-sm font-semibold"
      style={{ backgroundColor: bg, color: text }}
    >
      {label}
    </span>
  )
}
