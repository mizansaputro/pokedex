import { type ReactElement } from 'react'
import { act } from 'react'
import { render } from '@testing-library/react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { MotionConfig } from 'motion/react'
import {
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
  Outlet,
  RouterProvider,
} from '@tanstack/react-router'
import { intersectionCallbacks } from './setup'

/** A fresh, retry-free QueryClient so tests fail fast and stay isolated. */
function createTestQueryClient() {
  return new QueryClient({
    defaultOptions: { queries: { retry: false, gcTime: 0 } },
  })
}

/**
 * Renders a component under a real (memory) TanStack Router so route hooks
 * (useSearch / useNavigate / useParams) resolve, plus the app's providers.
 * `reducedMotion="always"` makes Framer Motion resolve instantly so tests never
 * depend on animation timing (CLAUDE.md testing rule). The component under test
 * is mounted as the matched route's component at `route`.
 */
export function renderWithProviders(
  ui: ReactElement,
  { route = '/' }: { route?: string } = {},
) {
  const rootRoute = createRootRoute({ component: Outlet })
  const indexRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: '/',
    component: () => ui,
    validateSearch: (search: Record<string, unknown>) => search,
  })
  const detailRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: '/pokemon/$name',
    component: () => ui,
  })
  const router = createRouter({
    routeTree: rootRoute.addChildren([indexRoute, detailRoute]),
    history: createMemoryHistory({ initialEntries: [route] }),
  })

  return render(
    <QueryClientProvider client={createTestQueryClient()}>
      <MotionConfig reducedMotion="always">
        {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
        <RouterProvider router={router as any} />
      </MotionConfig>
    </QueryClientProvider>,
  )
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
