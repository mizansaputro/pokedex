import { useQuery } from '@tanstack/react-query'
import { getTypes } from '@/services/pokemonService'

/** Selectable type filter options. Cached indefinitely (static data). */
export function useTypes() {
  return useQuery({
    queryKey: ['types'],
    queryFn: ({ signal }) => getTypes(signal),
    staleTime: Infinity,
  })
}
