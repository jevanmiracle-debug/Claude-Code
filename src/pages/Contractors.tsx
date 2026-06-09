import PageHeader from '../components/PageHeader'
import AnimatedSection from '../components/AnimatedSection'
import Card from '../components/Card'
import StatCard from '../components/StatCard'
import Button from '../components/Button'
import StatusBadge from '../components/StatusBadge'
import DataTable from '../components/DataTable'
import type { Column } from '../components/DataTable'

interface Custody extends Record<string, unknown> {
  id: string
  contractor: string
  item: string
  amount: number
  status: 'in-progress' | 'paid' | 'pending'
}

const custody: Custody[] = [
  { id: 'CST-301', contractor: 'مؤسسة الواحة', item: 'عهدة مواد زراعة', amount: 4500.0, status: 'in-progress' },
  { id: 'CST-302', contractor: 'شركة البناء الأخضر', item: 'معدات ري', amount: 2800.0, status: 'paid' },
  { id: 'CST-303', contractor: 'مقاولات الديرة', item: 'دفعة مقدمة', amount: 6000.0, status: 'pending' },
]

const columns: Column<Custody>[] = [
  { key: 'id', label: 'رقم العهدة' },
  { key: 'contractor', label: 'المقاول' },
  { key: 'item', label: 'البند' },
  {
    key: 'amount',
    label: 'المبلغ (KWD)',
    numeric: true,
    render: (r) => r.amount.toLocaleString('en-US', { minimumFractionDigits: 3 }),
  },
  { key: 'status', label: 'الحالة', render: (r) => <StatusBadge status={r.status} /> },
]

export default function Contractors() {
  return (
    <div className="flex flex-col gap-stack-lg">
      <PageHeader
        title="إدارة المقاولين والعهد"
        subtitle="Contractors & Custody — vendors and advance payments"
        actions={<Button variant="primary">عهدة جديدة</Button>}
      />

      <AnimatedSection>
        <div className="grid grid-cols-1 gap-gutter sm:grid-cols-3">
          <StatCard label="المقاولون النشطون" value="12" />
          <StatCard label="إجمالي العهد" value="13,300" hint="دينار كويتي" />
          <StatCard label="عهد معلقة" value="4" />
        </div>
      </AnimatedSection>

      <AnimatedSection>
        <Card className="p-5">
          <h2 className="mb-4 text-headline-sm">سجل العهد</h2>
          <DataTable columns={columns} rows={custody} rowKey={(r) => r.id} />
        </Card>
      </AnimatedSection>
    </div>
  )
}
