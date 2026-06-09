interface FinancialWidgetProps {
  total: number
  paid: number
  outstanding: number
  currency?: string
}

function fmt(value: number): string {
  return value.toLocaleString('en-US', { minimumFractionDigits: 3, maximumFractionDigits: 3 })
}

export default function FinancialWidget({
  total,
  paid,
  outstanding,
  currency = 'KWD',
}: FinancialWidgetProps) {
  return (
    <div className="flex flex-col gap-4 rounded-md bg-surface-container-low p-4">
      <div>
        <p className="text-label-md text-text-secondary">إجمالي قيمة المشروع</p>
        <p className="font-tabular text-headline-md font-semibold text-text-primary">
          {fmt(total)}{' '}
          <span className="text-body-md text-text-secondary">{currency}</span>
        </p>
      </div>
      <div className="flex items-stretch gap-4">
        <div className="flex-1">
          <p className="text-label-sm text-text-secondary">المدفوع</p>
          <p className="font-tabular text-body-lg font-semibold text-text-primary">
            {fmt(paid)} {currency}
          </p>
        </div>
        <div
          className="w-px self-stretch"
          style={{ backgroundColor: 'var(--color-outline-variant)' }}
          aria-hidden="true"
        />
        <div className="flex-1">
          <p className="text-label-sm text-text-secondary">المتبقي</p>
          <p className="font-tabular text-body-lg font-semibold text-text-primary">
            {fmt(outstanding)} {currency}
          </p>
        </div>
      </div>
    </div>
  )
}
