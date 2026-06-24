import { useRef } from 'react'
import type { ReactNode } from 'react'
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion'

interface ParallaxSectionProps {
  background: ReactNode
  children: ReactNode
  className?: string
}

export default function ParallaxSection({
  background,
  children,
  className = '',
}: ParallaxSectionProps) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '40%'])
  const fgY = useTransform(scrollYProgress, [0, 1], ['0%', '15%'])
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.08])

  return (
    <div
      ref={ref}
      className={`relative overflow-hidden rounded-xl ${className}`}
    >
      <motion.div
        className="absolute inset-0"
        style={reduce ? undefined : { y: bgY, scale }}
        aria-hidden="true"
      >
        {background}
      </motion.div>
      <motion.div
        className="relative"
        style={reduce ? undefined : { y: fgY }}
      >
        {children}
      </motion.div>
    </div>
  )
}
