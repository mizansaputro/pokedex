import { type ReactElement, type ReactNode } from 'react'
import { render } from '@testing-library/react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { MotionConfig } from 'motion/react'
import { MemoryRouter } from 'react-router-dom'
import { act } from 'react'
import { intersectionCallbacks } from './setup'

/** A fresh, retry-free QueryClient so tests fail fast and stay isolated. */
function createTestQueryClient() {
  return new QueryClient({
    defaultOptions: { queries: { retry: false, gcTime: 0 } },
  })
}

/**
 * Renders a tree with all app providers. `reducedMotion="always"` makes Framer
 * Motion transitions resolve instantly so tests never depend on animation
 * timing (CLAUDE.md testing rule).
 */
export function renderWithProviders(
  ui: ReactElement,
  { route = '/' }: { route?: string } = {},
) {
  function Wrapper({ children }: { children: ReactNode }) {
    return (
      <QueryClientProvider client={createTestQueryClient()}>
        <MotionConfig reducedMotion="always">
          <MemoryRouter initialEntries={[route]}>{children}</MemoryRouter>
        </MotionConfig>
      </QueryClientProvider>
    )
  }
  return render(ui, { wrapper: Wrapper })
}

/** Simulates the infinite-scroll sentinel entering the viewport. */
export function triggerIntersection() {
  act(() => {
    intersectionCallbacks.forEach((cb) =>
      cb(
        [{ isIntersecting: true } as IntersectionObserverEntry],
        {} as IntersectionObserver,
      ),
    )
  })
}
