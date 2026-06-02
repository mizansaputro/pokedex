/**
 * Pokémon domain service. Exposes intention-revealing functions that return
 * DOMAIN MODELS (never DTOs). The UI reaches these only through query hooks.
 *
 * Two list modes share one normalized shape (`PokemonListPage`):
 *   - browse:  `/pokemon?limit&offset` — natively paginated.
 *   - by type: `/type/{name}` — returns ALL members unpaginated, so we fetch
 *     the index once (cached upstream by the hook) and paginate client-side.
 *
 * Cards display type badges, which the list endpoints do not provide. We
 * therefore enrich each visible page slice with a detail fetch. This is a
 * bounded N+1 (one round per page of `limit` items, each individually cached
 * by React Query) — a deliberate trade of a few cached requests for correct,
 * complete card data. See CLAUDE.md "API Layer Rules".
 */
import { apiGet } from './apiClient'
import {
  mapListResource,
  mapPokemonDetail,
  mapPokemonSummary,
} from './mappers'
import type {
  PokeApiListDTO,
  PokeApiPokemonDTO,
  PokeApiTypeDetailDTO,
  PokeApiTypeListDTO,
} from '@/types/api'
import { POKEMON_TYPES } from '@/types/domain'
import type {
  Pokemon,
  PokemonDetail,
  PokemonListPage,
  PokemonType,
  PokemonTypeName,
} from '@/types/domain'
import { titleCase } from '@/utils/format'

export const PAGE_SIZE = 24

interface PageParams {
  offset: number
  limit?: number
  signal?: AbortSignal
}

/** Fetches a single Pokémon's full type/image data and maps to a summary. */
async function fetchSummary(
  nameOrId: string | number,
  signal?: AbortSignal,
): Promise<Pokemon> {
  const dto = await apiGet<PokeApiPokemonDTO>(`/pokemon/${nameOrId}`, { signal })
  return mapPokemonSummary(dto)
}

/** Enriches lightweight resources with types/imagery via bounded parallel fetch. */
async function enrich(
  resources: Pokemon[],
  signal?: AbortSignal,
): Promise<Pokemon[]> {
  return Promise.all(resources.map((resource) => fetchSummary(resource.id, signal)))
}

/** Browse mode: a natively paginated page of Pokémon. */
export async function getPokemonPage({
  offset,
  limit = PAGE_SIZE,
  signal,
}: PageParams): Promise<PokemonListPage> {
  const dto = await apiGet<PokeApiListDTO>(
    `/pokemon?limit=${limit}&offset=${offset}`,
    { signal },
  )
  const resources = dto.results.map(mapListResource)
  const items = await enrich(resources, signal)
  const next = offset + limit
  return {
    items,
    nextOffset: next < dto.count ? next : null,
    total: dto.count,
  }
}

/**
 * The full ordered index of Pokémon for a type. One request; the hook caches
 * it with a long staleTime so client-side pagination needs no refetch.
 */
export async function getTypeIndex(
  type: PokemonTypeName,
  signal?: AbortSignal,
): Promise<Pokemon[]> {
  const dto = await apiGet<PokeApiTypeDetailDTO>(`/type/${type}`, { signal })
  return dto.pokemon
    .map((entry) => mapListResource(entry.pokemon))
    .sort((a, b) => a.id - b.id)
}

/**
 * The complete, lightweight index of every Pokémon (id + name + derived
 * image). One cheap request, cached indefinitely — this is the searchable
 * corpus so name search spans the entire dex, not just loaded pages.
 */
export async function getAllPokemonIndex(
  signal?: AbortSignal,
): Promise<Pokemon[]> {
  const dto = await apiGet<PokeApiListDTO>('/pokemon?limit=100000&offset=0', {
    signal,
  })
  return dto.results.map(mapListResource).sort((a, b) => a.id - b.id)
}

/** Case-insensitive name filter over a pre-built index. */
export function filterIndexByName(index: Pokemon[], query: string): Pokemon[] {
  const q = query.trim().toLowerCase()
  if (!q) return index
  return index.filter((p) => p.name.includes(q))
}

/** Paginate a pre-fetched index (type or search results) and enrich the slice. */
export async function getIndexPage(
  index: Pokemon[],
  { offset, limit = PAGE_SIZE, signal }: PageParams,
): Promise<PokemonListPage> {
  const slice = index.slice(offset, offset + limit)
  const items = await enrich(slice, signal)
  const next = offset + limit
  return {
    items,
    nextOffset: next < index.length ? next : null,
    total: index.length,
  }
}

/** Full detail for the detail page. */
export async function getPokemonByName(
  name: string,
  signal?: AbortSignal,
): Promise<PokemonDetail> {
  const dto = await apiGet<PokeApiPokemonDTO>(`/pokemon/${name}`, { signal })
  return mapPokemonDetail(dto)
}

/** Selectable type filter options, restricted to the known battle types. */
export async function getTypes(signal?: AbortSignal): Promise<PokemonType[]> {
  const dto = await apiGet<PokeApiTypeListDTO>('/type', { signal })
  const known = new Set<string>(POKEMON_TYPES)
  return dto.results
    .filter((resource) => known.has(resource.name))
    .map((resource) => ({
      name: resource.name as PokemonTypeName,
      label: titleCase(resource.name),
    }))
}
