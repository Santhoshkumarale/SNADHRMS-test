import { useEffect, useState, type CSSProperties, type ReactNode } from 'react'
import { useInView } from '../../hooks/useInView'

interface SequentialDropProps {
  order: number
  children: ReactNode
  className?: string
  /** ms between each step in the sequence */
  interval?: number
  play: boolean
}

export function SequentialDrop({ order, children, className = '', interval = 420, play }: SequentialDropProps) {
  const style = {
    '--seq-delay': `${order * interval}ms`,
  } as CSSProperties

  return (
    <div
      className={`ai-seq-drop ${play ? 'ai-seq-drop-play' : ''} ${className}`}
      style={style}
    >
      {children}
    </div>
  )
}

/** Watches section and enables the drop sequence once in viewport */
export function useAISequence(stepCount: number, interval = 420) {
  const { ref, inView } = useInView<HTMLElement>({ threshold: 0.15, rootMargin: '0px 0px -5% 0px' })
  const [play, setPlay] = useState(false)

  useEffect(() => {
    if (inView) setPlay(true)
  }, [inView])

  const totalDuration = stepCount * interval + 650

  return { ref, play, inView, totalDuration, interval }
}

/** Step index when globe orbits should start spinning */
export const AI_SEQ_GLOBE = 1
/** First capability card order index */
export const AI_SEQ_FIRST_CARD = 4
