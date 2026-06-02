import '@testing-library/jest-dom/vitest'
import { afterAll, afterEach, beforeAll, vi } from 'vitest'
import { cleanup } from '@testing-library/react'
import { server } from './mocks/server'

// jsdom has no IntersectionObserver. Stub it so components that observe a
// sentinel don't crash. Tests that need to trigger "scroll into view" can call
// the captured callback directly (see triggerIntersection in test-utils).
class MockIntersectionObserver implements IntersectionObserver {
  readonly root = null
  readonly rootMargin = ''
  readonly thresholds = []
  constructor(public callback: IntersectionObserverCallback) {
    intersectionCallbacks.add(callback)
  }
  observe = vi.fn()
  unobserve = vi.fn()
  disconnect = vi.fn(() => intersectionCallbacks.delete(this.callback))
  takeRecords = () => []
}

export const intersectionCallbacks = new Set<IntersectionObserverCallback>()
vi.stubGlobal('IntersectionObserver', MockIntersectionObserver)

// Start the MSW server; fail loudly on any unmocked request so tests can
// never accidentally hit the real PokeAPI.
beforeAll(() => server.listen({ onUnhandledRequest: 'error' }))

afterEach(() => {
  cleanup()
  server.resetHandlers()
  intersectionCallbacks.clear()
})

afterAll(() => server.close())
