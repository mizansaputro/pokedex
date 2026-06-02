import { Outlet, useLocation } from '@tanstack/react-router'
import { AnimatePresence, motion } from 'motion/react'
import { Header } from '@/components/layout/Header'

/** App frame: persistent header + crossfaded routed content. */
export function RootLayout() {
  // Key by pathname only, so changing `?search=` doesn't remount the list.
  const { pathname } = useLocation()

  return (
    <div className="min-h-dvh bg-bg text-fg">
      <Header />
      <main>
        <AnimatePresence mode="wait">
          <motion.div
            key={pathname}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  )
}
