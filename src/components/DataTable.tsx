import type { ReactNode } from 'react'

export interface Column<T extends Record<string, unknown>> {
  key: string
  label: string
  numeric?: boolean
  render?: (row: T) => ReactNode
}

interface DataTableProps<T extends Record<string, unknown>> {
  columns: Column<T>[]
  rows: T[]
  onRowClick?: (row: T) => void
  rowKey: (row: T) => string
}

export default function DataTable<T extends Record<string, unknown>>({
  columns,
  rows,
  onRowClick,
  rowKey,
}: DataTableProps<T>) {
  return (
    <div className="overflow-x-auto rounded-lg border border-outline-variant">
      <table className="w-full border-collapse text-right text-body-md">
        <thead>
          <tr>
            {columns.map((col) => (
              <th
                key={col.key}
                scope="col"
                className="sticky top-0 z-base bg-surface-container-low px-4 py-3 text-label-md font-semibold text-text-secondary text-right whitespace-nowrap"
              >
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, idx) => (
            <tr
              key={rowKey(row)}
              onClick={onRowClick ? () => onRowClick(row) : undefined}
              className={`${idx % 2 === 1 ? 'bg-surface-container-low/40' : 'bg-surface-1'} transition-colors duration-fast hover:bg-surface-container ${onRowClick ? 'cursor-pointer' : ''}`}
            >
              {columns.map((col) => (
                <td
                  key={col.key}
                  className={`px-4 py-3 text-text-primary border-t border-outline-variant ${col.numeric ? 'font-tabular' : ''}`}
                >
                  {col.render ? col.render(row) : String(row[col.key] ?? '')}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
