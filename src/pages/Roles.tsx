import { motion } from 'framer-motion'
import PageHeader from '../components/PageHeader'
import AnimatedSection from '../components/AnimatedSection'
import Card from '../components/Card'
import Button from '../components/Button'
import { useMotionVariants } from '../lib/motion'

interface Role {
  id: string
  name: string
  members: number
  permissions: string[]
}

const roles: Role[] = [
  { id: 'r1', name: 'مدير النظام', members: 2, permissions: ['كل الصلاحيات', 'إدارة المستخدمين', 'الإعدادات'] },
  { id: 'r2', name: 'مدير مشاريع', members: 5, permissions: ['المشاريع', 'العملاء', 'التقارير'] },
  { id: 'r3', name: 'محاسب', members: 3, permissions: ['الفواتير', 'المالية', 'التقارير المالية'] },
  { id: 'r4', name: 'مشرف ميداني', members: 8, permissions: ['الزيارات الميدانية', 'الصيانة'] },
]

const allPermissions = ['عرض', 'إنشاء', 'تعديل', 'حذف', 'اعتماد']

export default function Roles() {
  const { staggerContainer, fadeUp } = useMotionVariants()
  return (
    <div className="flex flex-col gap-stack-lg">
      <PageHeader
        title="إدارة الصلاحيات والأدوار"
        subtitle="Roles & Permissions — access control matrix"
        actions={<Button variant="primary">دور جديد</Button>}
      />

      <AnimatedSection>
        <motion.div
          className="grid grid-cols-1 gap-gutter sm:grid-cols-2"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {roles.map((role) => (
            <motion.div key={role.id} variants={fadeUp}>
              <Card className="flex flex-col gap-3 p-5">
                <div className="flex items-center justify-between">
                  <h2 className="text-headline-sm">{role.name}</h2>
                  <span className="font-tabular text-label-md text-text-secondary">
                    {role.members} أعضاء
                  </span>
                </div>
                <ul className="flex flex-wrap gap-2">
                  {role.permissions.map((perm) => (
                    <li
                      key={perm}
                      className="rounded-full bg-surface-container px-3 py-1 text-label-sm text-text-secondary"
                    >
                      {perm}
                    </li>
                  ))}
                </ul>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </AnimatedSection>

      <AnimatedSection>
        <Card className="p-5">
          <h2 className="mb-4 text-headline-sm">مصفوفة الصلاحيات</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-right text-body-md">
              <thead>
                <tr>
                  <th scope="col" className="bg-surface-container-low px-4 py-3 text-label-md font-semibold text-text-secondary text-right">الوحدة</th>
                  {allPermissions.map((p) => (
                    <th key={p} scope="col" className="bg-surface-container-low px-4 py-3 text-label-md font-semibold text-text-secondary text-center">
                      {p}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {['المشاريع', 'الفواتير', 'العملاء', 'المستخدمين'].map((module) => (
                  <tr key={module} className="border-t border-outline-variant">
                    <td className="px-4 py-3 font-semibold text-text-primary">{module}</td>
                    {allPermissions.map((p) => (
                      <td key={p} className="px-4 py-3 text-center text-text-secondary" aria-label={`${module} - ${p}`}>
                        ✓
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </AnimatedSection>
    </div>
  )
}
