import { motion, useReducedMotion } from 'framer-motion'
import type { ReactNode } from 'react'
import {
  fadeDown,
  fadeIn,
  fadeLeft,
  fadeRight,
  fadeUp,
  reducedFade,
  scaleIn,
  viewportOnce,
} from '../animations/variants'

const animations = {
  fade: fadeIn,
  'fade-up': fadeUp,
  'fade-down': fadeDown,
  'fade-left': fadeLeft,
  'fade-right': fadeRight,
  zoom: scaleIn,
} as const

export type SectionAnimation = keyof typeof animations

type Props = {
  animation?: SectionAnimation
  children: ReactNode
  className?: string
  delay?: number
  as?: 'div' | 'section' | 'article' | 'figure'
}

export default function AnimatedSection({
  animation = 'fade-up',
  children,
  className,
  delay = 0,
  as = 'div',
}: Props) {
  const reduceMotion = useReducedMotion()
  const variants = reduceMotion ? reducedFade : animations[animation]
  const MotionTag = motion[as]

  return (
    <MotionTag
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      transition={{ delay: reduceMotion ? 0 : delay }}
    >
      {children}
    </MotionTag>
  )
}
