import '@testing-library/jest-dom/vitest'
import { afterAll, afterEach, beforeAll, vi } from 'vitest'
import { cleanup } from '@testing-library/react'
import { server } from './mocks/server'

// jsdom has no IntersectionObserver. Stub it so components that observe a
// sentinel don't crash. Tests that need to trigger "scroll into view" can call
// the captured callback directly (see triggerIntersection in test-utils).
export const intersectionCallbacks = new Set<IntersectionObserverCallback>()

class MockIntersectionObserver {
  private readonly callback: IntersectionObserverCallback
  constructor(callback: IntersectionObserverCallback) {
    this.callback = callback
    intersectionCallbacks.add(callback)
  }
  observe = vi.fn()
  unobserve = vi.fn()
  takeRecords = vi.fn(() => [])
  disconnect = vi.fn(() => intersectionCallbacks.delete(this.callback))
}

vi.stubGlobal('IntersectionObserver', MockIntersectionObserver)

// jsdom lacks ResizeObserver, which Framer Motion's useScroll may touch.
class MockResizeObserver {
  observe = vi.fn()
  unobserve = vi.fn()
  disconnect = vi.fn()
}
vi.stubGlobal('ResizeObserver', MockResizeObserver)

// jsdom doesn't implement window.scrollTo; TanStack Router's scroll
// restoration calls it. Stub to silence "Not implemented" noise.
vi.stubGlobal('scrollTo', vi.fn())

// Start the MSW server; fail loudly on any unmocked request so tests can
// never accidentally hit the real PokeAPI.
beforeAll(() => server.listen({ onUnhandledRequest: 'error' }))

afterEach(() => {
  cleanup()
  server.resetHandlers()
  intersectionCallbacks.clear()
})

afterAll(() => server.close())
