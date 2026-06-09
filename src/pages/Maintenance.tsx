import PageHeader from '../components/PageHeader'
import AnimatedSection from '../components/AnimatedSection'
import Card from '../components/Card'
import StatCard from '../components/StatCard'
import Button from '../components/Button'
import StatusBadge from '../components/StatusBadge'
import DataTable from '../components/DataTable'
import type { Column } from '../components/DataTable'

interface Contract extends Record<string, unknown> {
  id: string
  site: string
  frequency: string
  next: string
  status: 'in-progress' | 'pending' | 'paid'
}

const contracts: Contract[] = [
  { id: 'MNT-12', site: 'فيلا الشاطئ', frequency: 'أسبوعي', next: '2026-06-15', status: 'in-progress' },
  { id: 'MNT-13', site: 'مجمع النخيل', frequency: 'شهري', next: '2026-06-20', status: 'pending' },
  { id: 'MNT-14', site: 'حديقة القرين', frequency: 'أسبوعي', next: '2026-06-12', status: 'in-progress' },
  { id: 'MNT-15', site: 'واجهة المكتب', frequency: 'نصف شهري', next: '2026-06-18', status: 'paid' },
]

const columns: Column<Contract>[] = [
  { key: 'id', label: 'رقم العقد' },
  { key: 'site', label: 'الموقع' },
  { key: 'frequency', label: 'التكرار' },
  { key: 'next', label: 'الزيارة القادمة', numeric: true },
  { key: 'status', label: 'الحالة', render: (r) => <StatusBadge status={r.status} /> },
]

export default function Maintenance() {
  return (
    <div className="flex flex-col gap-stack-lg">
      <PageHeader
        title="إدارة الصيانة الدورية"
        subtitle="Maintenance — recurring service contracts"
        actions={<Button variant="primary">عقد صيانة</Button>}
      />

      <AnimatedSection>
        <div className="grid grid-cols-1 gap-gutter sm:grid-cols-3">
          <StatCard label="عقود نشطة" value="24" />
          <StatCard label="زيارات هذا الأسبوع" value="11" />
          <StatCard label="عقود تنتهي قريباً" value="3" />
        </div>
      </AnimatedSection>

      <AnimatedSection>
        <Card className="p-5">
          <h2 className="mb-4 text-headline-sm">عقود الصيانة</h2>
          <DataTable columns={columns} rows={contracts} rowKey={(r) => r.id} />
        </Card>
      </AnimatedSection>
    </div>
  )
}
