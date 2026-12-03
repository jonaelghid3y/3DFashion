import { useCallback, useEffect, useRef } from 'react'

const LOCK_MS = 900
const WHEEL_THRESHOLD = 40
const SWIPE_THRESHOLD = 60

// Moves between full-screen sections with the wheel, keyboard and vertical swipes.
// Elements marked data-scroll-lock (for example the atelier panel) keep their own scrolling.
export default function useSectionNavigation(section, setSection, count, { swipe = true } = {}) {
  const current = useRef(section)
  const lockedUntil = useRef(0)
  const wheelTotal = useRef(0)
  const touchStart = useRef(null)

  current.current = section

  const go = useCallback(
    (next) => {
      const clamped = Math.max(0, Math.min(count - 1, next))
      if (clamped === current.current) return
      lockedUntil.current = performance.now() + LOCK_MS
      setSection(clamped)
    },
    [count, setSection],
  )

  useEffect(() => {
    const insideLock = (target) => target instanceof Element && target.closest('[data-scroll-lock]')
    const locked = () => performance.now() < lockedUntil.current

    const onWheel = (event) => {
      if (insideLock(event.target) || locked()) return
      wheelTotal.current += event.deltaY
      if (Math.abs(wheelTotal.current) < WHEEL_THRESHOLD) return
      go(current.current + Math.sign(wheelTotal.current))
      wheelTotal.current = 0
    }

    const onKey = (event) => {
      if (event.target instanceof Element && event.target.closest('input, textarea, select')) return
      if (['ArrowDown', 'PageDown'].includes(event.key)) go(current.current + 1)
      if (['ArrowUp', 'PageUp'].includes(event.key)) go(current.current - 1)
    }

    const onTouchStart = (event) => {
      touchStart.current = insideLock(event.target) ? null : event.touches[0].clientY
    }

    const onTouchEnd = (event) => {
      if (touchStart.current === null || !swipe || locked()) return
      const delta = touchStart.current - event.changedTouches[0].clientY
      if (Math.abs(delta) > SWIPE_THRESHOLD) go(current.current + Math.sign(delta))
      touchStart.current = null
    }

    window.addEventListener('wheel', onWheel, { passive: true })
    window.addEventListener('keydown', onKey)
    window.addEventListener('touchstart', onTouchStart, { passive: true })
    window.addEventListener('touchend', onTouchEnd, { passive: true })
    return () => {
      window.removeEventListener('wheel', onWheel)
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('touchstart', onTouchStart)
      window.removeEventListener('touchend', onTouchEnd)
    }
  }, [go, swipe])

  return go
}
