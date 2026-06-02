import { type ReactNode, useState } from 'react'
import { QueryClientProvider } from '@tanstack/react-query'
import { MotionConfig } from 'motion/react'
import { createQueryClient } from './queryClient'

/**
 * App-wide providers. `MotionConfig reducedMotion="user"` makes every Framer
 * Motion animation honor the OS `prefers-reduced-motion` setting globally
 * (see DESIGN.md a11y rules). Tests override this to "always" for determinism.
 */
export function AppProviders({ children }: { children: ReactNode }) {
  const [queryClient] = useState(createQueryClient)

  return (
    <QueryClientProvider client={queryClient}>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </QueryClientProvider>
  )
}
