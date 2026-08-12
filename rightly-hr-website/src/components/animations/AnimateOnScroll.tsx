import type { ReactNode } from 'react'
import { useInView } from '../../hooks/useInView'

type AnimationVariant = 'fade-up' | 'fade-down' | 'fade-left' | 'fade-right' | 'scale' | 'fade' | 'blur-up' | 'zoom-in'

interface AnimateOnScrollProps {
  children: ReactNode
  variant?: AnimationVariant
  delay?: number
  duration?: number
  className?: string
  once?: boolean
}

const variantClasses: Record<AnimationVariant, string> = {
  'fade-up': 'animate-on-scroll-up',
  'fade-down': 'animate-on-scroll-down',
  'fade-left': 'animate-on-scroll-left',
  'fade-right': 'animate-on-scroll-right',
  scale: 'animate-on-scroll-scale',
  fade: 'animate-on-scroll-fade',
  'blur-up': 'animate-on-scroll-blur',
  'zoom-in': 'animate-on-scroll-zoom',
}

export default function AnimateOnScroll({
  children,
  variant = 'fade-up',
  delay = 0,
  duration = 700,
  className = '',
  once = true,
}: AnimateOnScrollProps) {
  const { ref, inView } = useInView<HTMLDivElement>({ triggerOnce: once })

  return (
    <div
      ref={ref}
      className={`${variantClasses[variant]} ${inView ? 'is-visible' : ''} ${className}`}
      style={{ transitionDelay: `${delay}ms`, transitionDuration: `${duration}ms` }}
    >
      {children}
    </div>
  )
}
