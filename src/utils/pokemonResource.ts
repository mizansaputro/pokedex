/**
 * Helpers for deriving identity and imagery from PokeAPI resources.
 *
 * The list endpoint (`/pokemon`) returns only `{ name, url }` with no id or
 * image. Rather than fire a detail request per card (an N+1 waterfall), we
 * extract the id from the resource URL and derive the artwork URL from it.
 */

const OFFICIAL_ARTWORK_BASE =
  'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork'

/** Extracts the numeric id from a resource URL like ".../pokemon/25/". */
export function extractIdFromUrl(url: string): number {
  const match = url.match(/\/(\d+)\/?$/)
  if (!match) {
    throw new Error(`Could not extract id from PokeAPI url: ${url}`)
  }
  return Number(match[1])
}

/** Official-artwork URL derived from a Pokémon id (no network needed). */
export function officialArtworkUrl(id: number): string {
  return `${OFFICIAL_ARTWORK_BASE}/${id}.png`
}

/** Picks the best available image, falling back to derived official artwork. */
export function resolveImageUrl(id: number, fromSprite?: string | null): string {
  return fromSprite ?? officialArtworkUrl(id)
}
