import { useEffect, useRef, useState } from 'react'

import { publicUrl } from '../../utils/publicUrl'

const LOGO_SRC = publicUrl('/logo/rightlyhr-logo.png')

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], input, textarea, select, label, summary, [href], .cursor-pointer, [type="submit"], [type="button"]'

function isTouchDevice() {
  if (typeof window === 'undefined') return true
  return 'ontouchstart' in window || navigator.maxTouchPoints > 0
}

function prefersReducedMotion() {
  if (typeof window === 'undefined') return true
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false)
  const [visible, setVisible] = useState(false)
  const [isPointer, setIsPointer] = useState(false)
  const [isClicking, setIsClicking] = useState(false)

  const ringRef = useRef<HTMLDivElement>(null)
  const dotRef = useRef<HTMLDivElement>(null)
  const pos = useRef({ x: 0, y: 0 })
  const ringPos = useRef({ x: 0, y: 0 })
  const raf = useRef<number>(0)

  useEffect(() => {
    const touch = isTouchDevice()
    const reduced = prefersReducedMotion()
    const finePointer = window.matchMedia('(pointer: fine)').matches

    if (touch || reduced || !finePointer) {
      document.documentElement.classList.add('native-cursor')
      return
    }

    setEnabled(true)
    document.documentElement.classList.add('custom-cursor-active')

    const lerp = (start: number, end: number, factor: number) => start + (end - start) * factor

    const animate = () => {
      ringPos.current.x = lerp(ringPos.current.x, pos.current.x, 0.18)
      ringPos.current.y = lerp(ringPos.current.y, pos.current.y, 0.18)

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${pos.current.x}px, ${pos.current.y}px, 0)`
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringPos.current.x}px, ${ringPos.current.y}px, 0)`
      }

      raf.current = requestAnimationFrame(animate)
    }

    const onMove = (e: MouseEvent) => {
      pos.current = { x: e.clientX, y: e.clientY }
      setVisible(true)

      const target = e.target as Element | null
      setIsPointer(Boolean(target?.closest(INTERACTIVE_SELECTOR)))
    }

    const onDown = () => setIsClicking(true)
    const onUp = () => setIsClicking(false)
    const onLeave = () => setVisible(false)
    const onEnter = () => setVisible(true)

    raf.current = requestAnimationFrame(animate)
    window.addEventListener('mousemove', onMove)
    window.addEventListener('mousedown', onDown)
    window.addEventListener('mouseup', onUp)
    document.documentElement.addEventListener('mouseleave', onLeave)
    document.documentElement.addEventListener('mouseenter', onEnter)

    return () => {
      cancelAnimationFrame(raf.current)
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mousedown', onDown)
      window.removeEventListener('mouseup', onUp)
      document.documentElement.removeEventListener('mouseleave', onLeave)
      document.documentElement.removeEventListener('mouseenter', onEnter)
      document.documentElement.classList.remove('custom-cursor-active')
    }
  }, [])

  if (!enabled) return null

  const stateClass = [
    visible ? 'is-visible' : '',
    isPointer ? 'is-pointer' : '',
    isClicking ? 'is-clicking' : '',
  ].filter(Boolean).join(' ')

  return (
    <>
      <div ref={ringRef} className={`custom-cursor-ring ${stateClass}`} aria-hidden="true" />
      <div ref={dotRef} className={`custom-cursor-dot ${stateClass}`} aria-hidden="true">
        <img
          src={LOGO_SRC}
          alt=""
          className={`custom-cursor-logo ${stateClass}`}
          draggable={false}
        />
      </div>
    </>
  )
}
