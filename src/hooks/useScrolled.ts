import { useEffect, useState } from 'react'

/**
 * Returns whether the window is scrolled past `threshold` px. Used to switch
 * between the lightweight "hero" state (top) and the glassy "browsing" state.
 *
 * State is updated directly in the (passive) scroll handler with a bail-out:
 * the updater returns the previous value when the boolean hasn't changed, so
 * React only re-renders on the threshold crossing — no rAF dependency (which a
 * background tab would pause) and no per-frame churn.
 */
export function useScrolled(threshold = 40): boolean {
  const [scrolled, setScrolled] = useState(
    () => typeof window !== 'undefined' && window.scrollY > threshold,
  )

  useEffect(() => {
    const onScroll = () => {
      setScrolled((prev) => {
        const next = window.scrollY > threshold
        return next === prev ? prev : next
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll() // sync once in case we mount mid-scroll
    return () => window.removeEventListener('scroll', onScroll)
  }, [threshold])

  return scrolled
}
