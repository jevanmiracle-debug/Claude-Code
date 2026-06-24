import type { ReactNode } from 'react'

interface PageHeaderProps {
  title: string
  subtitle?: string
  actions?: ReactNode
}

export default function PageHeader({ title, subtitle, actions }: PageHeaderProps) {
  return (
    <header className="mb-stack-lg flex flex-wrap items-start justify-between gap-4 border-b border-outline-variant pb-stack-md">
      <div className="flex flex-col gap-1">
        <h1 className="font-headline text-headline-lg text-text-primary">{title}</h1>
        {subtitle && (
          <p className="text-body-md text-text-secondary">{subtitle}</p>
        )}
      </div>
      {actions && <div className="flex items-center gap-2">{actions}</div>}
    </header>
  )
}
