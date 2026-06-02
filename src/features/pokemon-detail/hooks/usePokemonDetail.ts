import { useQuery } from '@tanstack/react-query'
import { getPokemonByName } from '@/services/pokemonService'

/** Full detail for a single Pokémon, keyed by name. */
export function usePokemonDetail(name: string) {
  return useQuery({
    queryKey: ['pokemon-detail', name],
    queryFn: ({ signal }) => getPokemonByName(name, signal),
    enabled: Boolean(name),
  })
}
