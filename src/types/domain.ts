/**
 * Domain models — the clean shapes the application consumes.
 *
 * The UI and hooks depend ONLY on these types, never on PokeAPI DTOs.
 * This is the abstraction boundary that keeps the app insulated from the API.
 */

export const POKEMON_TYPES = [
  'normal',
  'fire',
  'water',
  'electric',
  'grass',
  'ice',
  'fighting',
  'poison',
  'ground',
  'flying',
  'psychic',
  'bug',
  'rock',
  'ghost',
  'dragon',
  'dark',
  'steel',
  'fairy',
] as const

export type PokemonTypeName = (typeof POKEMON_TYPES)[number]

/** A selectable type filter option. */
export interface PokemonType {
  name: PokemonTypeName
  label: string
}

/** Lightweight item rendered in the infinite list grid. */
export interface Pokemon {
  id: number
  name: string
  imageUrl: string
  types: PokemonTypeName[]
}

export interface PokemonStat {
  name: string // 'hp', 'attack', ...
  label: string // 'HP', 'Attack', ...
  value: number // 0–255
}

export interface PokemonAbility {
  name: string
  isHidden: boolean
}

/** Full detail for the detail page. */
export interface PokemonDetail extends Pokemon {
  height: number // metres (converted from decimetres)
  weight: number // kilograms (converted from hectograms)
  baseExperience: number | null
  abilities: PokemonAbility[]
  stats: PokemonStat[]
}

/** Normalized, paginated list result returned by the service. */
export interface PokemonListPage {
  items: Pokemon[]
  nextOffset: number | null // null when there are no more pages
  total: number
}
