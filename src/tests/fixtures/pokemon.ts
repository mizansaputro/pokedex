/** Minimal but realistic PokeAPI fixtures for deterministic tests. */
import type {
  PokeApiNamedResource,
  PokeApiPokemonDTO,
  PokeApiTypeDetailDTO,
  PokeApiTypeListDTO,
} from '@/types/api'

export const TOTAL_COUNT = 1302

export function makePokemonDTO(
  overrides: Partial<PokeApiPokemonDTO> = {},
): PokeApiPokemonDTO {
  return {
    id: 25,
    name: 'pikachu',
    height: 4,
    weight: 60,
    base_experience: 112,
    sprites: {
      front_default: 'https://img/pikachu-front.png',
      other: {
        'official-artwork': {
          front_default: 'https://img/pikachu-artwork.png',
        },
      },
    },
    types: [{ slot: 1, type: { name: 'electric', url: 'https://pokeapi.co/api/v2/type/13/' } }],
    abilities: [
      { ability: { name: 'static', url: '' }, is_hidden: false },
      { ability: { name: 'lightning-rod', url: '' }, is_hidden: true },
    ],
    stats: [
      { base_stat: 35, stat: { name: 'hp', url: '' } },
      { base_stat: 55, stat: { name: 'attack', url: '' } },
      { base_stat: 50, stat: { name: 'special-attack', url: '' } },
      { base_stat: 90, stat: { name: 'speed', url: '' } },
    ],
    ...overrides,
  }
}

/** Named first page used by both the service and integration tests. */
export const FIRST_PAGE_RESULTS: PokeApiNamedResource[] = [
  { name: 'bulbasaur', url: 'https://pokeapi.co/api/v2/pokemon/1/' },
  { name: 'charmander', url: 'https://pokeapi.co/api/v2/pokemon/4/' },
  { name: 'pikachu', url: 'https://pokeapi.co/api/v2/pokemon/25/' },
]

/** Detail overrides keyed by id or name, returned by the detail handler. */
export const NAMED_POKEMON: Record<string, Partial<PokeApiPokemonDTO>> = {
  '1': { id: 1, name: 'bulbasaur', types: [{ slot: 1, type: { name: 'grass', url: '' } }, { slot: 2, type: { name: 'poison', url: '' } }] },
  bulbasaur: { id: 1, name: 'bulbasaur', types: [{ slot: 1, type: { name: 'grass', url: '' } }, { slot: 2, type: { name: 'poison', url: '' } }] },
  '4': { id: 4, name: 'charmander', types: [{ slot: 1, type: { name: 'fire', url: '' } }] },
  charmander: { id: 4, name: 'charmander', types: [{ slot: 1, type: { name: 'fire', url: '' } }] },
  '25': { id: 25, name: 'pikachu' },
  pikachu: { id: 25, name: 'pikachu' },
  '26': { id: 26, name: 'raichu', types: [{ slot: 1, type: { name: 'electric', url: '' } }] },
  '100': { id: 100, name: 'voltorb', types: [{ slot: 1, type: { name: 'electric', url: '' } }] },
}

export const TYPE_LIST_DTO: PokeApiTypeListDTO = {
  results: [
    { name: 'electric', url: 'https://pokeapi.co/api/v2/type/13/' },
    { name: 'fire', url: 'https://pokeapi.co/api/v2/type/10/' },
    { name: 'water', url: 'https://pokeapi.co/api/v2/type/11/' },
    // PokeAPI also returns non-battle types that must be filtered out:
    { name: 'unknown', url: 'https://pokeapi.co/api/v2/type/10001/' },
    { name: 'stellar', url: 'https://pokeapi.co/api/v2/type/10002/' },
  ],
}

export const ELECTRIC_TYPE_DETAIL_DTO: PokeApiTypeDetailDTO = {
  pokemon: [
    { slot: 1, pokemon: { name: 'pikachu', url: 'https://pokeapi.co/api/v2/pokemon/25/' } },
    { slot: 1, pokemon: { name: 'raichu', url: 'https://pokeapi.co/api/v2/pokemon/26/' } },
    { slot: 2, pokemon: { name: 'voltorb', url: 'https://pokeapi.co/api/v2/pokemon/100/' } },
  ],
}
