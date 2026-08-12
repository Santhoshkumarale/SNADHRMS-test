import { useEffect, useState } from 'react'
import { useInView } from '../../hooks/useInView'

interface AnimatedProgressProps {
  value: number
  className?: string
  barClassName?: string
  delay?: number
}

export default function AnimatedProgress({
  value,
  className = '',
  barClassName = 'bg-gradient-to-r from-primary-500 to-secondary-500',
  delay = 0,
}: AnimatedProgressProps) {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [width, setWidth] = useState(0)

  useEffect(() => {
    if (!inView) return
    const timer = setTimeout(() => setWidth(value), delay)
    return () => clearTimeout(timer)
  }, [inView, value, delay])

  return (
    <div ref={ref} className={`flex-1 bg-gray-200 rounded-full h-2 overflow-hidden ${className}`}>
      <div
        className={`h-2 rounded-full transition-all duration-1000 ease-out ${barClassName}`}
        style={{ width: `${width}%` }}
      />
    </div>
  )
}
