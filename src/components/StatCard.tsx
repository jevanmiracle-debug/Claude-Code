import type { ReactNode } from 'react'
import Card from './Card'

interface StatCardProps {
  label: string
  value: string
  hint?: string
  icon?: ReactNode
}

export default function StatCard({ label, value, hint, icon }: StatCardProps) {
  return (
    <Card className="flex items-center justify-between gap-3 p-4">
      <div className="flex flex-col gap-1">
        <p className="text-label-md text-text-secondary">{label}</p>
        <p className="font-tabular text-headline-md font-semibold text-text-primary">
          {value}
        </p>
        {hint && <p className="text-label-sm text-text-secondary">{hint}</p>}
      </div>
      {icon && (
        <span className="inline-flex h-11 w-11 items-center justify-center rounded-md bg-primary-fixed text-nav-active-text">
          {icon}
        </span>
      )}
    </Card>
  )
}
