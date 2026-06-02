import { useCallback } from 'react'
import { useNavigate, useSearch } from '@tanstack/react-router'

/**
 * Reads/writes the `?search=` query param — the single source of truth for the
 * search term (shareable, survives refresh, works with back/forward). Writes
 * use `replace` so typing doesn't flood the history stack.
 *
 * `strict: false` keeps this decoupled from a specific route id, so the hook
 * (and the components using it) stay independently testable.
 */
export function useSearchParam(): readonly [string, (next: string) => void] {
  const search = useSearch({ strict: false }) as { search?: string }
  const navigate = useNavigate()
  const value = search.search ?? ''

  const setSearch = useCallback(
    (next: string) => {
      void navigate({
        to: '.',
        search: (prev: Record<string, unknown>) => ({
          ...prev,
          search: next || undefined,
        }),
        replace: true,
      })
    },
    [navigate],
  )

  return [value, setSearch] as const
}
