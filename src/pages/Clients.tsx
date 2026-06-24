import { motion } from 'framer-motion'
import PageHeader from '../components/PageHeader'
import AnimatedSection from '../components/AnimatedSection'
import Card from '../components/Card'
import StatCard from '../components/StatCard'
import StatusBadge from '../components/StatusBadge'
import Button from '../components/Button'
import { useMotionVariants } from '../lib/motion'

const stats = [
  { label: 'إجمالي العملاء', value: '64' },
  { label: 'عملاء محتملون', value: '19' },
  { label: 'معدل التحويل', value: '34%' },
]

interface Client {
  id: string
  name: string
  segment: string
  status: 'new' | 'in-progress' | 'paid' | 'pending'
}

const clients: Client[] = [
  { id: 'c1', name: 'أحمد الصباح', segment: 'فلل خاصة', status: 'in-progress' },
  { id: 'c2', name: 'شركة المراعي', segment: 'قطاع تجاري', status: 'new' },
  { id: 'c3', name: 'بلدية الكويت', segment: 'قطاع حكومي', status: 'paid' },
  { id: 'c4', name: 'مها العتيبي', segment: 'فلل خاصة', status: 'pending' },
  { id: 'c5', name: 'خالد المطيري', segment: 'مجمعات سكنية', status: 'new' },
  { id: 'c6', name: 'نورة الفهد', segment: 'فلل خاصة', status: 'in-progress' },
]

export default function Clients() {
  const { staggerContainer, fadeUp } = useMotionVariants()
  return (
    <div className="flex flex-col gap-stack-lg">
      <PageHeader
        title="إدارة العملاء والتسويق"
        subtitle="Clients & Marketing — CRM and lead pipeline"
        actions={<Button variant="primary">عميل جديد</Button>}
      />

      <AnimatedSection>
        <div className="grid grid-cols-1 gap-gutter sm:grid-cols-3">
          {stats.map((s) => (
            <StatCard key={s.label} label={s.label} value={s.value} />
          ))}
        </div>
      </AnimatedSection>

      <AnimatedSection>
        <h2 className="mb-4 text-headline-sm">دليل العملاء</h2>
        <motion.div
          className="grid grid-cols-1 gap-gutter sm:grid-cols-2 lg:grid-cols-3"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {clients.map((c) => (
            <motion.div key={c.id} variants={fadeUp}>
              <Card className="flex items-center gap-3 p-4">
                <span
                  className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-cta-light font-semibold"
                  style={{ color: 'var(--color-on-cta-light)' }}
                  aria-hidden="true"
                >
                  {c.name.charAt(0)}
                </span>
                <div className="flex flex-1 flex-col gap-1">
                  <span className="font-semibold text-text-primary">{c.name}</span>
                  <span className="text-label-sm text-text-secondary">{c.segment}</span>
                </div>
                <StatusBadge status={c.status} />
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </AnimatedSection>
    </div>
  )
}
