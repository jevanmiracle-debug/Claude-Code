import { motion } from 'framer-motion'
import PageHeader from '../components/PageHeader'
import AnimatedSection from '../components/AnimatedSection'
import Card from '../components/Card'
import Button from '../components/Button'
import { useMotionVariants } from '../lib/motion'

interface Doc {
  id: string
  name: string
  size: string
  modified: string
  type: string
}

const docs: Doc[] = [
  { id: 'd1', name: 'مخطط حديقة فيلا الشاطئ.pdf', size: '4.2 MB', modified: '2026-06-08', type: 'مخطط' },
  { id: 'd2', name: 'عقد مجمع النخيل.docx', size: '820 KB', modified: '2026-06-06', type: 'عقد' },
  { id: 'd3', name: 'فاتورة INV-2043.pdf', size: '210 KB', modified: '2026-05-28', type: 'فاتورة' },
  { id: 'd4', name: 'تقرير معاينة القرين.pdf', size: '1.6 MB', modified: '2026-05-25', type: 'تقرير' },
  { id: 'd5', name: 'قائمة النباتات المعتمدة.xlsx', size: '340 KB', modified: '2026-05-20', type: 'جدول' },
  { id: 'd6', name: 'صور موقع السالمية.zip', size: '12.4 MB', modified: '2026-05-18', type: 'أرشيف' },
]

export default function Documents() {
  const { staggerContainer, fadeUp } = useMotionVariants()
  return (
    <div className="flex flex-col gap-stack-lg">
      <PageHeader
        title="أرشيف المستندات وإدارة الملفات"
        subtitle="Document Archive — contracts, blueprints and reports"
        actions={
          <>
            <Button variant="ghost">تصدير</Button>
            <Button variant="primary">رفع مستند</Button>
          </>
        }
      />

      <AnimatedSection>
        <motion.div
          className="grid grid-cols-1 gap-gutter sm:grid-cols-2 lg:grid-cols-3"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {docs.map((doc) => (
            <motion.div key={doc.id} variants={fadeUp}>
              <Card level={2} className="flex items-center gap-3 p-4">
                <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-surface-container text-text-secondary" aria-hidden="true">
                  <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M13 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V9l-7-7zM13 2v7h7" />
                  </svg>
                </span>
                <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                  <span className="truncate font-semibold text-text-primary">{doc.name}</span>
                  <span className="text-label-sm text-text-secondary">
                    {doc.type} · <span className="font-tabular">{doc.size}</span> · آخر تعديل{' '}
                    <span className="font-tabular">{doc.modified}</span>
                  </span>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </AnimatedSection>
    </div>
  )
}
