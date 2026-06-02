/**
 * Raw PokeAPI response shapes (DTOs).
 *
 * These types are QUARANTINED: they describe what PokeAPI returns and must
 * never leak above the service layer. Services map them to domain models
 * (see `src/types/domain.ts`). If PokeAPI changes shape, only this file and
 * the mappers change.
 */

export interface PokeApiNamedResource {
  name: string
  url: string
}

export interface PokeApiListDTO {
  count: number
  next: string | null
  previous: string | null
  results: PokeApiNamedResource[]
}

export interface PokeApiPokemonDTO {
  id: number
  name: string
  height: number // decimetres
  weight: number // hectograms
  base_experience: number | null
  sprites: {
    front_default: string | null
    other?: {
      'official-artwork'?: {
        front_default: string | null
      }
      dream_world?: {
        front_default: string | null
      }
    }
  }
  types: Array<{
    slot: number
    type: PokeApiNamedResource
  }>
  abilities: Array<{
    ability: PokeApiNamedResource
    is_hidden: boolean
  }>
  stats: Array<{
    base_stat: number
    stat: PokeApiNamedResource
  }>
}

export interface PokeApiTypeListDTO {
  results: PokeApiNamedResource[]
}

/** Response from `/type/{name}` — lists every Pokémon of a given type. */
export interface PokeApiTypeDetailDTO {
  pokemon: Array<{
    pokemon: PokeApiNamedResource
    slot: number
  }>
}
