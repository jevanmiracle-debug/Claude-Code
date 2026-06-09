import type { ButtonHTMLAttributes, ReactNode } from 'react'

type Variant = 'primary' | 'secondary' | 'ghost'
type Size = 'sm' | 'md' | 'lg'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
  size?: Size
  icon?: ReactNode
  iconOnly?: boolean
  loading?: boolean
}

const variantClasses: Record<Variant, string> = {
  primary:
    'bg-cta text-on-cta hover:brightness-110 active:brightness-95 border-2 border-transparent',
  secondary:
    'bg-transparent text-nav-bg border-2 border-nav-bg hover:bg-nav-bg/5 active:bg-nav-bg/10',
  ghost:
    'bg-transparent text-text-secondary border-2 border-transparent hover:bg-surface-container active:bg-surface-container-high',
}

const sizeClasses: Record<Size, string> = {
  sm: 'text-label-md px-3 py-1.5 gap-1.5',
  md: 'text-body-md px-4 py-2.5 gap-2',
  lg: 'text-body-lg px-6 py-3 gap-2.5',
}

function Spinner() {
  return (
    <span
      className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent"
      aria-hidden="true"
    />
  )
}

export default function Button({
  variant = 'primary',
  size = 'md',
  icon,
  iconOnly = false,
  loading = false,
  disabled,
  type = 'button',
  className = '',
  children,
  ...rest
}: ButtonProps) {
  const base =
    'inline-flex items-center justify-center font-label font-semibold rounded select-none ' +
    'min-h-[2.75rem] min-w-[2.75rem] transition-[background,filter,box-shadow] duration-fast ease-out ' +
    'outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ' +
    'focus-visible:outline-[color:var(--color-primary-fixed)] ' +
    'disabled:opacity-50 disabled:cursor-not-allowed'

  return (
    <button
      type={type}
      disabled={disabled || loading}
      className={`${base} ${variantClasses[variant]} ${sizeClasses[size]} ${iconOnly ? 'aspect-square px-0' : ''} ${className}`}
      aria-busy={loading || undefined}
      {...rest}
    >
      {loading ? (
        <Spinner />
      ) : (
        <>
          {icon && <span aria-hidden="true">{icon}</span>}
          {!iconOnly && children}
        </>
      )}
    </button>
  )
}
