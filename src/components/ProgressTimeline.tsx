import { motion } from 'framer-motion'
import { useMotionVariants } from '../lib/motion'

export interface Phase {
  label: string
  status: 'done' | 'active' | 'upcoming'
}

interface ProgressTimelineProps {
  phases: Phase[]
}

function nodeColor(status: Phase['status']): string {
  if (status === 'done') return 'var(--color-nav-bg)'
  if (status === 'active') return 'var(--color-cta)'
  return 'var(--color-outline-variant)'
}

export default function ProgressTimeline({ phases }: ProgressTimelineProps) {
  const { staggerContainer, fadeUp } = useMotionVariants()
  return (
    <motion.ol
      className="flex w-full items-start justify-between gap-2"
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
    >
      {phases.map((phase, idx) => (
        <motion.li
          key={phase.label}
          variants={fadeUp}
          className="relative flex flex-1 flex-col items-center gap-2 text-center"
        >
          {idx < phases.length - 1 && (
            <span
              className="absolute top-1.5 h-0.5 w-full"
              style={{
                right: '50%',
                backgroundColor:
                  phase.status === 'done'
                    ? 'var(--color-nav-bg)'
                    : 'var(--color-outline-variant)',
              }}
              aria-hidden="true"
            />
          )}
          <span
            className="relative z-base h-3 w-3 rounded-full"
            style={{
              backgroundColor: nodeColor(phase.status),
              boxShadow:
                phase.status === 'active'
                  ? '0 0 0 4px rgba(148, 73, 44, 0.25)'
                  : 'none',
            }}
          />
          <span className="text-label-sm text-text-secondary">{phase.label}</span>
        </motion.li>
      ))}
    </motion.ol>
  )
}
