import PageHeader from '../components/PageHeader'
import AnimatedSection from '../components/AnimatedSection'
import Card from '../components/Card'
import Button from '../components/Button'
import StatusBadge from '../components/StatusBadge'
import DataTable from '../components/DataTable'
import type { Column } from '../components/DataTable'

interface User extends Record<string, unknown> {
  id: string
  name: string
  role: string
  email: string
  status: 'in-progress' | 'pending' | 'cancelled'
}

const users: User[] = [
  { id: 'u1', name: 'سارة العنزي', role: 'مدير مشاريع', email: 'sara@gardendesign.com', status: 'in-progress' },
  { id: 'u2', name: 'يوسف الراشد', role: 'مهندس تنفيذ', email: 'yousef@gardendesign.com', status: 'in-progress' },
  { id: 'u3', name: 'فاطمة الدوسري', role: 'محاسب', email: 'fatima@gardendesign.com', status: 'pending' },
  { id: 'u4', name: 'عبدالله الخالدي', role: 'مشرف ميداني', email: 'abdullah@gardendesign.com', status: 'cancelled' },
]

const columns: Column<User>[] = [
  { key: 'name', label: 'الاسم' },
  { key: 'role', label: 'الدور' },
  { key: 'email', label: 'البريد الإلكتروني' },
  {
    key: 'status',
    label: 'الحالة',
    render: (r) => <StatusBadge status={r.status} />,
  },
]

export default function Users() {
  return (
    <div className="flex flex-col gap-stack-lg">
      <PageHeader
        title="إدارة المستخدمين"
        subtitle="User Management — team members and access"
        actions={<Button variant="primary">إضافة مستخدم</Button>}
      />
      <AnimatedSection>
        <Card className="p-5">
          <DataTable columns={columns} rows={users} rowKey={(r) => r.id} />
        </Card>
      </AnimatedSection>
    </div>
  )
}
