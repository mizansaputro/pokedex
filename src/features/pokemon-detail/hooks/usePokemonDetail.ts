import { useQuery } from '@tanstack/react-query'
import { getPokemonByName } from '@/services/pokemonService'

export const pokemonDetailKeys = {
  detail: (name: string) => ['pokemon-detail', name] as const,
}

/** Full detail for a single Pokémon, keyed by name. */
export function usePokemonDetail(name: string) {
  return useQuery({
    queryKey: pokemonDetailKeys.detail(name),
    queryFn: ({ signal }) => getPokemonByName(name, signal),
    enabled: Boolean(name),
  })
}
