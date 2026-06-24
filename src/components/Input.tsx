import { useId } from 'react'
import type { InputHTMLAttributes } from 'react'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string
  error?: string
  hint?: string
}

export default function Input({
  label,
  error,
  hint,
  id,
  className = '',
  ...rest
}: InputProps) {
  const generatedId = useId()
  const inputId = id ?? generatedId
  const hintId = `${inputId}-hint`
  const errorId = `${inputId}-error`

  return (
    <div className="flex flex-col gap-1.5">
      <label
        htmlFor={inputId}
        className="text-label-md font-semibold text-text-primary"
      >
        {label}
      </label>
      <input
        id={inputId}
        className={`min-h-[2.75rem] rounded bg-surface-1 px-3 py-2 text-body-md text-text-primary text-right
          border border-outline-variant outline-none transition-colors duration-fast
          focus:border-nav-bg focus:ring-1 focus:ring-nav-bg
          ${error ? 'border-error focus:border-error focus:ring-error' : ''}
          ${className}`}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : hint ? hintId : undefined}
        {...rest}
      />
      {hint && !error && (
        <p id={hintId} className="text-label-sm text-text-secondary">
          {hint}
        </p>
      )}
      {error && (
        <p id={errorId} className="text-label-sm text-error">
          {error}
        </p>
      )}
    </div>
  )
}
