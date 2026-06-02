/**
 * DTO → domain model mappers. Pure functions, fully unit-tested.
 * This is where PokeAPI's shape is translated into the app's clean models;
 * nothing above the service layer should ever see a raw DTO.
 */
import type {
  PokeApiNamedResource,
  PokeApiPokemonDTO,
} from '@/types/api'
import { POKEMON_TYPES } from '@/types/domain'
import type {
  Pokemon,
  PokemonDetail,
  PokemonTypeName,
} from '@/types/domain'
import { formatStatLabel, titleCase } from '@/utils/format'
import {
  extractIdFromUrl,
  resolveImageUrl,
} from '@/utils/pokemonResource'

const TYPE_SET = new Set<string>(POKEMON_TYPES)

/** Narrows an arbitrary type string to a known PokemonTypeName, or drops it. */
function toKnownType(name: string): PokemonTypeName | null {
  return TYPE_SET.has(name) ? (name as PokemonTypeName) : null
}

/**
 * Maps a bare list resource (`{ name, url }`) to a lightweight Pokemon.
 * Types are unknown at this stage and populated lazily by the detail fetch.
 */
export function mapListResource(resource: PokeApiNamedResource): Pokemon {
  const id = extractIdFromUrl(resource.url)
  return {
    id,
    name: resource.name,
    imageUrl: resolveImageUrl(id),
    types: [],
  }
}

/** Maps a full Pokémon DTO to the lightweight list model. */
export function mapPokemonSummary(dto: PokeApiPokemonDTO): Pokemon {
  return {
    id: dto.id,
    name: dto.name,
    imageUrl: resolveImageUrl(
      dto.id,
      dto.sprites.other?.['official-artwork']?.front_default ??
        dto.sprites.front_default,
    ),
    types: dto.types
      .slice()
      .sort((a, b) => a.slot - b.slot)
      .map((entry) => toKnownType(entry.type.name))
      .filter((type): type is PokemonTypeName => type !== null),
  }
}

/** Maps a full Pokémon DTO to the detail model. */
export function mapPokemonDetail(dto: PokeApiPokemonDTO): PokemonDetail {
  return {
    ...mapPokemonSummary(dto),
    height: dto.height,
    weight: dto.weight,
    baseExperience: dto.base_experience,
    abilities: dto.abilities.map((entry) => ({
      name: titleCase(entry.ability.name),
      isHidden: entry.is_hidden,
    })),
    stats: dto.stats.map((entry) => ({
      name: entry.stat.name,
      label: formatStatLabel(entry.stat.name),
      value: entry.base_stat,
    })),
  }
}
