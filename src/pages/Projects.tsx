import { useState } from 'react'
import { motion } from 'framer-motion'
import PageHeader from '../components/PageHeader'
import AnimatedSection from '../components/AnimatedSection'
import Card from '../components/Card'
import StatusBadge from '../components/StatusBadge'
import ProgressTimeline from '../components/ProgressTimeline'
import Button from '../components/Button'
import Modal from '../components/Modal'
import Input from '../components/Input'
import { useMotionVariants } from '../lib/motion'

interface Project {
  id: string
  name: string
  client: string
  value: number
  status: 'new' | 'in-progress' | 'paid' | 'pending' | 'cancelled'
  phases: { label: string; status: 'done' | 'active' | 'upcoming' }[]
}

const projects: Project[] = [
  {
    id: 'PRJ-1042',
    name: 'حديقة فيلا الشاطئ',
    client: 'أحمد الصباح',
    value: 18500,
    status: 'in-progress',
    phases: [
      { label: 'التصميم', status: 'done' },
      { label: 'الاعتماد', status: 'done' },
      { label: 'التنفيذ', status: 'active' },
      { label: 'التسليم', status: 'upcoming' },
    ],
  },
  {
    id: 'PRJ-1043',
    name: 'تنسيق مجمع النخيل',
    client: 'شركة المراعي',
    value: 32000,
    status: 'new',
    phases: [
      { label: 'التصميم', status: 'active' },
      { label: 'الاعتماد', status: 'upcoming' },
      { label: 'التنفيذ', status: 'upcoming' },
      { label: 'التسليم', status: 'upcoming' },
    ],
  },
  {
    id: 'PRJ-1031',
    name: 'صيانة حديقة القرين',
    client: 'بلدية الكويت',
    value: 9750,
    status: 'paid',
    phases: [
      { label: 'التصميم', status: 'done' },
      { label: 'الاعتماد', status: 'done' },
      { label: 'التنفيذ', status: 'done' },
      { label: 'التسليم', status: 'done' },
    ],
  },
]

export default function Projects() {
  const { staggerContainer, fadeUp } = useMotionVariants()
  const [open, setOpen] = useState(false)
  const [name, setName] = useState('')

  return (
    <div className="flex flex-col gap-stack-lg">
      <PageHeader
        title="إدارة المشاريع والتنفيذ"
        subtitle="Projects & Execution — track design phases and delivery"
        actions={
          <Button variant="primary" onClick={() => setOpen(true)}>
            مشروع جديد
          </Button>
        }
      />

      <AnimatedSection>
        <motion.div
          className="grid grid-cols-1 gap-gutter lg:grid-cols-2"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {projects.map((p) => (
            <motion.div key={p.id} variants={fadeUp}>
              <Card className="flex flex-col gap-4 p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h2 className="text-headline-sm">{p.name}</h2>
                    <p className="text-label-sm text-text-secondary">
                      {p.id} · {p.client}
                    </p>
                  </div>
                  <StatusBadge status={p.status} />
                </div>
                <p className="font-tabular text-body-lg font-semibold text-text-primary">
                  {p.value.toLocaleString('en-US', { minimumFractionDigits: 3 })} KWD
                </p>
                <ProgressTimeline phases={p.phases} />
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </AnimatedSection>

      <Modal open={open} onClose={() => setOpen(false)} title="إنشاء مشروع جديد">
        <form
          className="flex flex-col gap-4"
          onSubmit={(e) => {
            e.preventDefault()
            setOpen(false)
          }}
        >
          <Input
            label="اسم المشروع"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="مثال: حديقة فيلا الروضة"
            required
          />
          <Input label="اسم العميل" placeholder="اسم العميل" required />
          <div className="flex justify-end gap-2">
            <Button variant="ghost" onClick={() => setOpen(false)}>
              إلغاء
            </Button>
            <Button type="submit" variant="primary">
              حفظ
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  )
}
