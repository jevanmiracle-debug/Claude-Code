import { motion } from 'framer-motion'
import PageHeader from '../components/PageHeader'
import AnimatedSection from '../components/AnimatedSection'
import Card from '../components/Card'
import Button from '../components/Button'
import StatusBadge from '../components/StatusBadge'
import { useMotionVariants } from '../lib/motion'

interface Visit {
  id: string
  site: string
  supervisor: string
  date: string
  status: 'new' | 'in-progress' | 'paid' | 'pending'
  note: string
}

const visits: Visit[] = [
  { id: 'FV-501', site: 'فيلا الشاطئ - السالمية', supervisor: 'عبدالله الخالدي', date: '2026-06-08', status: 'in-progress', note: 'متابعة تركيب نظام الري بالتنقيط.' },
  { id: 'FV-502', site: 'مجمع النخيل - الجهراء', supervisor: 'يوسف الراشد', date: '2026-06-07', status: 'new', note: 'معاينة أولية للموقع وأخذ القياسات.' },
  { id: 'FV-503', site: 'حديقة القرين', supervisor: 'سارة العنزي', date: '2026-06-05', status: 'paid', note: 'استلام نهائي وتسليم للعميل.' },
  { id: 'FV-504', site: 'واجهة مكتب - العاصمة', supervisor: 'عبدالله الخالدي', date: '2026-06-03', status: 'pending', note: 'بانتظار اعتماد العميل لبدء الزراعة.' },
]

export default function FieldVisits() {
  const { staggerContainer, fadeUp } = useMotionVariants()
  return (
    <div className="flex flex-col gap-stack-lg">
      <PageHeader
        title="سجل الزيارات الميدانية والعمليات"
        subtitle="Field Visits — site inspections and operations log"
        actions={<Button variant="primary">تسجيل زيارة</Button>}
      />

      <AnimatedSection>
        <motion.ul
          className="flex flex-col gap-gutter"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {visits.map((v) => (
            <motion.li key={v.id} variants={fadeUp}>
              <Card className="flex flex-col gap-3 p-5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex flex-col gap-1">
                    <h2 className="text-headline-sm">{v.site}</h2>
                    <p className="text-label-sm text-text-secondary">
                      {v.id} · {v.supervisor} · <span className="font-tabular">{v.date}</span>
                    </p>
                  </div>
                  <StatusBadge status={v.status} />
                </div>
                <p className="text-body-md text-text-secondary">{v.note}</p>
              </Card>
            </motion.li>
          ))}
        </motion.ul>
      </AnimatedSection>
    </div>
  )
}
