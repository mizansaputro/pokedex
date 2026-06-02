import { useEffect, useRef } from 'react'

/**
 * Calls `onIntersect` when the returned ref's element scrolls into view.
 * Used to drive infinite scrolling without manual scroll math.
 */
export function useIntersectionObserver(
  onIntersect: () => void,
  options: { enabled?: boolean; rootMargin?: string } = {},
) {
  const { enabled = true, rootMargin = '400px' } = options
  const ref = useRef<HTMLDivElement | null>(null)
  // Keep the latest callback without re-subscribing the observer each render.
  const callback = useRef(onIntersect)
  useEffect(() => {
    callback.current = onIntersect
  }, [onIntersect])

  useEffect(() => {
    const element = ref.current
    if (!element || !enabled) return

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) callback.current()
      },
      { rootMargin },
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [enabled, rootMargin])

  return ref
}
