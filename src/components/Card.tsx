import type { ReactNode } from 'react'

interface CardProps {
  level?: 1 | 2
  className?: string
  children: ReactNode
}

export default function Card({ level = 1, className = '', children }: CardProps) {
  const levelClasses =
    level === 2
      ? 'bg-surface-2 shadow-modal border border-outline-variant'
      : 'bg-surface-1 shadow-card'
  return (
    <div className={`rounded-lg ${levelClasses} ${className}`}>{children}</div>
  )
}
