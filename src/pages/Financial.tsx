import PageHeader from '../components/PageHeader'
import AnimatedSection from '../components/AnimatedSection'
import Card from '../components/Card'
import FinancialWidget from '../components/FinancialWidget'
import StatusBadge from '../components/StatusBadge'
import Button from '../components/Button'
import DataTable from '../components/DataTable'
import type { Column } from '../components/DataTable'

interface Invoice extends Record<string, unknown> {
  id: string
  client: string
  amount: number
  date: string
  status: 'paid' | 'pending' | 'cancelled'
}

const invoices: Invoice[] = [
  { id: 'INV-2041', client: 'أحمد الصباح', amount: 6250.0, date: '2026-05-12', status: 'paid' },
  { id: 'INV-2042', client: 'شركة المراعي', amount: 11000.0, date: '2026-05-20', status: 'pending' },
  { id: 'INV-2043', client: 'بلدية الكويت', amount: 9750.0, date: '2026-05-28', status: 'paid' },
  { id: 'INV-2044', client: 'مها العتيبي', amount: 3400.0, date: '2026-06-02', status: 'pending' },
  { id: 'INV-2045', client: 'خالد المطيري', amount: 1800.0, date: '2026-06-05', status: 'cancelled' },
]

const columns: Column<Invoice>[] = [
  { key: 'id', label: 'رقم الفاتورة' },
  { key: 'client', label: 'العميل' },
  {
    key: 'amount',
    label: 'المبلغ (KWD)',
    numeric: true,
    render: (r) => r.amount.toLocaleString('en-US', { minimumFractionDigits: 3 }),
  },
  { key: 'date', label: 'التاريخ', numeric: true },
  { key: 'status', label: 'الحالة', render: (r) => <StatusBadge status={r.status} /> },
]

export default function Financial() {
  return (
    <div className="flex flex-col gap-stack-lg">
      <PageHeader
        title="الإدارة المالية والفواتير"
        subtitle="Financial Management — invoices and cash flow"
        actions={
          <>
            <Button variant="ghost">تصدير</Button>
            <Button variant="primary">فاتورة جديدة</Button>
          </>
        }
      />

      <AnimatedSection>
        <div className="grid grid-cols-1 gap-gutter lg:grid-cols-3">
          <Card className="p-5 lg:col-span-1">
            <h2 className="mb-4 text-headline-sm">نظرة عامة</h2>
            <FinancialWidget total={245600} paid={183200} outstanding={62400} />
          </Card>
          <Card className="flex flex-col justify-center gap-2 p-5">
            <p className="text-label-md text-text-secondary">متوسط مدة التحصيل</p>
            <p className="font-tabular text-headline-md font-semibold">21 يوم</p>
          </Card>
          <Card className="flex flex-col justify-center gap-2 p-5">
            <p className="text-label-md text-text-secondary">فواتير معلقة</p>
            <p className="font-tabular text-headline-md font-semibold">7</p>
          </Card>
        </div>
      </AnimatedSection>

      <AnimatedSection>
        <Card className="p-5">
          <h2 className="mb-4 text-headline-sm">سجل الفواتير</h2>
          <DataTable columns={columns} rows={invoices} rowKey={(r) => r.id} />
        </Card>
      </AnimatedSection>
    </div>
  )
}
