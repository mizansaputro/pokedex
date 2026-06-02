import {
  useInfiniteQuery,
  useQueryClient,
} from '@tanstack/react-query'
import {
  getPokemonPage,
  getTypeIndex,
  getTypePage,
  PAGE_SIZE,
} from '@/services/pokemonService'
import type { PokemonListPage, PokemonTypeName } from '@/types/domain'

export const pokemonListKeys = {
  all: ['pokemon-list'] as const,
  list: (type: PokemonTypeName | null) =>
    [...pokemonListKeys.all, type ?? 'all'] as const,
  typeIndex: (type: PokemonTypeName) => ['type-index', type] as const,
}

/**
 * Infinite Pokémon list. Transparently switches between two data sources:
 *   - no filter → natively paginated `/pokemon`.
 *   - a type    → the type's full index (fetched + cached once via the query
 *     cache) paginated client-side. Both yield the same `PokemonListPage`.
 */
export function usePokemonList(type: PokemonTypeName | null) {
  const queryClient = useQueryClient()

  return useInfiniteQuery({
    queryKey: pokemonListKeys.list(type),
    initialPageParam: 0,
    queryFn: async ({ pageParam, signal }): Promise<PokemonListPage> => {
      if (!type) {
        return getPokemonPage({ offset: pageParam, limit: PAGE_SIZE, signal })
      }
      // Fetch-and-cache the type index once; later pages reuse it.
      const index = await queryClient.ensureQueryData({
        queryKey: pokemonListKeys.typeIndex(type),
        queryFn: () => getTypeIndex(type, signal),
        staleTime: Infinity,
      })
      return getTypePage(index, { offset: pageParam, limit: PAGE_SIZE, signal })
    },
    getNextPageParam: (lastPage) => lastPage.nextOffset ?? undefined,
  })
}
