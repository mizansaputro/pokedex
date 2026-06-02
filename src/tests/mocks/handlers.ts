/** MSW request handlers — the network boundary for tests. No real PokeAPI. */
import { http, HttpResponse } from 'msw'
import {
  ELECTRIC_TYPE_DETAIL_DTO,
  LIST_DTO,
  makePokemonDTO,
  TYPE_LIST_DTO,
} from '@/tests/fixtures/pokemon'

const BASE = 'https://pokeapi.co/api/v2'

const POKEMON_BY_ID: Record<string, Parameters<typeof makePokemonDTO>[0]> = {
  '1': { id: 1, name: 'bulbasaur', types: [{ slot: 1, type: { name: 'grass', url: '' } }, { slot: 2, type: { name: 'poison', url: '' } }] },
  '4': { id: 4, name: 'charmander', types: [{ slot: 1, type: { name: 'fire', url: '' } }] },
  '25': { id: 25, name: 'pikachu' },
  '26': { id: 26, name: 'raichu', types: [{ slot: 1, type: { name: 'electric', url: '' } }] },
  '100': { id: 100, name: 'voltorb', types: [{ slot: 1, type: { name: 'electric', url: '' } }] },
}

export const handlers = [
  http.get(`${BASE}/pokemon`, ({ request }) => {
    const url = new URL(request.url)
    // Only the browse-list call (no id) is handled here.
    if (url.pathname.endsWith('/pokemon')) {
      return HttpResponse.json(LIST_DTO)
    }
    return HttpResponse.json(makePokemonDTO())
  }),

  http.get(`${BASE}/pokemon/:nameOrId`, ({ params }) => {
    const key = String(params.nameOrId)
    const override = POKEMON_BY_ID[key] ?? { name: key }
    return HttpResponse.json(makePokemonDTO(override))
  }),

  http.get(`${BASE}/type/:name`, ({ params }) => {
    if (params.name === 'electric') {
      return HttpResponse.json(ELECTRIC_TYPE_DETAIL_DTO)
    }
    return HttpResponse.json({ pokemon: [] })
  }),

  http.get(`${BASE}/type`, () => HttpResponse.json(TYPE_LIST_DTO)),
]
