import { motion } from 'framer-motion'
import PageHeader from '../components/PageHeader'
import AnimatedSection from '../components/AnimatedSection'
import Card from '../components/Card'
import StatCard from '../components/StatCard'
import StatusBadge from '../components/StatusBadge'
import ProgressTimeline from '../components/ProgressTimeline'
import FinancialWidget from '../components/FinancialWidget'
import Button from '../components/Button'
import { useMotionVariants } from '../lib/motion'

const stats = [
  { label: 'المشاريع النشطة', value: '18', hint: '+3 هذا الشهر' },
  { label: 'إيرادات الشهر', value: '42,500', hint: 'دينار كويتي' },
  { label: 'العملاء', value: '64', hint: '+8 جدد' },
  { label: 'زيارات ميدانية', value: '27', hint: 'هذا الأسبوع' },
]

const recent = [
  { id: 'p1', name: 'حديقة فيلا الشاطئ', client: 'أحمد الصباح', status: 'in-progress' as const },
  { id: 'p2', name: 'تنسيق مجمع النخيل', client: 'شركة المراعي', status: 'new' as const },
  { id: 'p3', name: 'صيانة حديقة القرين', client: 'بلدية الكويت', status: 'paid' as const },
  { id: 'p4', name: 'مشروع واجهة المكتب', client: 'مها العتيبي', status: 'pending' as const },
]

const phases = [
  { label: 'التصميم', status: 'done' as const },
  { label: 'الاعتماد', status: 'done' as const },
  { label: 'التنفيذ', status: 'active' as const },
  { label: 'التسليم', status: 'upcoming' as const },
]

export default function Dashboard() {
  const { staggerContainer, fadeUp } = useMotionVariants()
  return (
    <div className="flex flex-col gap-stack-lg">
      <PageHeader
        title="لوحة التحكم الرئيسية"
        subtitle="Main Dashboard — overview of projects and operations"
        actions={<Button variant="primary">مشروع جديد</Button>}
      />

      <AnimatedSection>
        <motion.div
          className="grid grid-cols-1 gap-gutter sm:grid-cols-2 lg:grid-cols-4"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {stats.map((s) => (
            <motion.div key={s.label} variants={fadeUp}>
              <StatCard label={s.label} value={s.value} hint={s.hint} />
            </motion.div>
          ))}
        </motion.div>
      </AnimatedSection>

      <div className="grid grid-cols-1 gap-gutter lg:grid-cols-3">
        <AnimatedSection className="lg:col-span-2">
          <Card className="p-5">
            <h2 className="mb-4 text-headline-sm">أحدث المشاريع</h2>
            <ul className="flex flex-col gap-3">
              {recent.map((r) => (
                <li
                  key={r.id}
                  className="flex items-center justify-between gap-3 rounded-md bg-surface-container-low p-3"
                >
                  <div className="flex flex-col">
                    <span className="font-semibold text-text-primary">{r.name}</span>
                    <span className="text-label-sm text-text-secondary">{r.client}</span>
                  </div>
                  <StatusBadge status={r.status} />
                </li>
              ))}
            </ul>
          </Card>
        </AnimatedSection>

        <AnimatedSection>
          <Card className="flex flex-col gap-4 p-5">
            <h2 className="text-headline-sm">الملخص المالي</h2>
            <FinancialWidget total={42500} paid={28750} outstanding={13750} />
          </Card>
        </AnimatedSection>
      </div>

      <AnimatedSection>
        <Card className="p-5">
          <h2 className="mb-5 text-headline-sm">مراحل مشروع حديقة فيلا الشاطئ</h2>
          <ProgressTimeline phases={phases} />
        </Card>
      </AnimatedSection>
    </div>
  )
}
