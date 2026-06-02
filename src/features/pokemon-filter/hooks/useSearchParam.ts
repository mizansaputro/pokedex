import { useCallback } from 'react'
import { useSearchParams } from 'react-router-dom'

/**
 * Reads/writes the `?search=` query param — the single source of truth for the
 * search term (shareable, survives refresh, works with back/forward). Writes
 * use `replace` so typing doesn't flood the history stack.
 */
export function useSearchParam(): readonly [string, (next: string) => void] {
  const [params, setParams] = useSearchParams()
  const search = params.get('search') ?? ''

  const setSearch = useCallback(
    (next: string) => {
      setParams(
        (prev) => {
          const updated = new URLSearchParams(prev)
          if (next) updated.set('search', next)
          else updated.delete('search')
          return updated
        },
        { replace: true },
      )
    },
    [setParams],
  )

  return [search, setSearch] as const
}
