import { useReducedMotion } from 'framer-motion'
import type { Variants } from 'framer-motion'

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] },
  },
}

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.25 } },
}

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.25, ease: [0.16, 1, 0.3, 1] },
  },
}

export const staggerContainer: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07 } },
}

export const slideInFromRight: Variants = {
  hidden: { opacity: 0, x: 32 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] },
  },
}

/* ── Reduced-motion variants (opacity only, same duration) ── */
export const reducedFadeUp: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.4 } },
}

export const reducedFadeIn: Variants = fadeIn

export const reducedScaleIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.25 } },
}

export const reducedSlideIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.4 } },
}

export interface MotionVariantSet {
  fadeUp: Variants
  fadeIn: Variants
  scaleIn: Variants
  staggerContainer: Variants
  slideIn: Variants
}

export function useMotionVariants(): MotionVariantSet {
  const reduce = useReducedMotion()
  return {
    fadeUp: reduce ? reducedFadeUp : fadeUp,
    fadeIn: reduce ? reducedFadeIn : fadeIn,
    scaleIn: reduce ? reducedScaleIn : scaleIn,
    staggerContainer,
    slideIn: reduce ? reducedSlideIn : slideInFromRight,
  }
}
