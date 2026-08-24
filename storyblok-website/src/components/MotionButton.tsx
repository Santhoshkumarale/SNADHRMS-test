import { motion, useReducedMotion } from 'framer-motion'
import type { ButtonHTMLAttributes, ReactNode } from 'react'
import CmsLink from './CmsLink'

type Props = {
  href?: string
  className?: string
  children: ReactNode
  type?: ButtonHTMLAttributes<HTMLButtonElement>['type']
  onClick?: ButtonHTMLAttributes<HTMLButtonElement>['onClick']
}

export default function MotionButton({
  href,
  className,
  children,
  type = 'button',
  onClick,
}: Props) {
  const reduceMotion = useReducedMotion()
  const hover = reduceMotion ? undefined : { scale: 1.05 }
  const tap = reduceMotion ? undefined : { scale: 0.95 }
  const transition = { duration: 0.2 }

  if (href) {
    return (
      <motion.span
        className="motion-button-wrap"
        whileHover={hover}
        whileTap={tap}
        transition={transition}
      >
        <CmsLink href={href} className={className}>
          {children}
        </CmsLink>
      </motion.span>
    )
  }

  return (
    <motion.button
      type={type}
      className={className}
      onClick={onClick}
      whileHover={hover}
      whileTap={tap}
      transition={transition}
    >
      {children}
    </motion.button>
  )
}
