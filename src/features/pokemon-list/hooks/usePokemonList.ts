import {
  keepPreviousData,
  useInfiniteQuery,
  useQueryClient,
} from '@tanstack/react-query'
import {
  filterIndexByName,
  getAllPokemonIndex,
  getIndexPage,
  getPokemonPage,
  getTypeIndex,
  PAGE_SIZE,
} from '@/services/pokemonService'
import type { Pokemon, PokemonListPage, PokemonTypeName } from '@/types/domain'

export const pokemonListKeys = {
  all: ['pokemon-list'] as const,
  list: (type: PokemonTypeName | null, search: string) =>
    [...pokemonListKeys.all, type ?? 'all', search || ''] as const,
  typeIndex: (type: PokemonTypeName) => ['type-index', type] as const,
  allIndex: ['pokemon-index'] as const,
}

interface ListParams {
  type: PokemonTypeName | null
  /** Already-debounced search term (the URL is debounced upstream). */
  search: string
}

/**
 * Infinite Pokémon list. Transparently switches between three data sources,
 * all yielding the same `PokemonListPage`:
 *   - search    → name-filter a cached index, paginate the matches.
 *   - type only → the type's index, paginated.
 *   - neither   → natively paginated `/pokemon`.
 *
 * Keying by {type, search} makes React Query handle cancellation and race
 * conditions for us: when the term changes the in-flight request is aborted and
 * only the latest key's data is shown. `keepPreviousData` holds the old results
 * on screen while the next ones load, so the grid never flashes a skeleton.
 */
export function usePokemonList({ type, search }: ListParams) {
  const queryClient = useQueryClient()

  return useInfiniteQuery({
    queryKey: pokemonListKeys.list(type, search),
    initialPageParam: 0,
    placeholderData: keepPreviousData,
    queryFn: async ({ pageParam, signal }): Promise<PokemonListPage> => {
      // Search: filter a cached index (type-scoped if a type is also active).
      if (search) {
        const base = type
          ? await queryClient.ensureQueryData({
              queryKey: pokemonListKeys.typeIndex(type),
              queryFn: () => getTypeIndex(type, signal),
              staleTime: Infinity,
            })
          : await queryClient.ensureQueryData<Pokemon[]>({
              queryKey: pokemonListKeys.allIndex,
              queryFn: () => getAllPokemonIndex(signal),
              staleTime: Infinity,
            })
        const matches = filterIndexByName(base, search)
        return getIndexPage(matches, { offset: pageParam, limit: PAGE_SIZE, signal })
      }

      // Type only: paginate the cached type index.
      if (type) {
        const index = await queryClient.ensureQueryData({
          queryKey: pokemonListKeys.typeIndex(type),
          queryFn: () => getTypeIndex(type, signal),
          staleTime: Infinity,
        })
        return getIndexPage(index, { offset: pageParam, limit: PAGE_SIZE, signal })
      }

      // Browse: native pagination.
      return getPokemonPage({ offset: pageParam, limit: PAGE_SIZE, signal })
    },
    getNextPageParam: (lastPage) => lastPage.nextOffset ?? undefined,
  })
}
