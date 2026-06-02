/** MSW request handlers — the network boundary for tests. No real PokeAPI. */
import { http, HttpResponse } from 'msw'
import {
  ELECTRIC_TYPE_DETAIL_DTO,
  FIRST_PAGE_RESULTS,
  makePokemonDTO,
  NAMED_POKEMON,
  TOTAL_COUNT,
  TYPE_LIST_DTO,
} from '@/tests/fixtures/pokemon'

const BASE = 'https://pokeapi.co/api/v2'

export const handlers = [
  // Browse list — offset-aware so successive pages return distinct items.
  http.get(`${BASE}/pokemon`, ({ request }) => {
    const url = new URL(request.url)
    const offset = Number(url.searchParams.get('offset') ?? '0')
    const limit = Number(url.searchParams.get('limit') ?? '24')

    const results =
      offset === 0
        ? FIRST_PAGE_RESULTS
        : Array.from({ length: limit }, (_, i) => {
            // Offset into a high id range so later pages never collide with
            // the named first-page ids (1, 4, 25).
            const id = 1000 + offset + i
            return { name: `pokemon-${id}`, url: `${BASE}/pokemon/${id}/` }
          })

    return HttpResponse.json({
      count: TOTAL_COUNT,
      next: `${BASE}/pokemon?offset=${offset + limit}&limit=${limit}`,
      previous: null,
      results,
    })
  }),

  // Detail — id-aware so generated pages map to consistent Pokémon.
  http.get(`${BASE}/pokemon/:nameOrId`, ({ params }) => {
    const key = String(params.nameOrId)
    if (NAMED_POKEMON[key]) {
      return HttpResponse.json(makePokemonDTO(NAMED_POKEMON[key]))
    }
    const numeric = Number(key)
    const override = Number.isNaN(numeric)
      ? { name: key }
      : { id: numeric, name: `pokemon-${numeric}` }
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
