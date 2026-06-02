import { QueryClient } from '@tanstack/react-query'

/**
 * PokeAPI data is effectively immutable, so we cache aggressively and disable
 * refetch-on-focus. This avoids redundant network traffic and makes navigation
 * feel instant (see CLAUDE.md "API Layer Rules" / performance notes).
 */
export function createQueryClient(): QueryClient {
  return new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 1000 * 60 * 60, // 1 hour
        gcTime: 1000 * 60 * 60 * 24, // 1 day
        refetchOnWindowFocus: false,
        retry: 1,
      },
    },
  })
}
