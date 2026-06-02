import type { PokemonTypeName } from '@/types/domain'

/**
 * Per-type accent colors (see DESIGN.md §2). These are ACCENTS only —
 * used for badge fills and a subtle hero glow, never as page backgrounds.
 * Applied via a CSS variable so the UI stays driven by one value per type.
 */
export const TYPE_ACCENT: Record<PokemonTypeName, string> = {
  normal: '#a8a77a',
  fire: '#f08030',
  water: '#6390f0',
  electric: '#f7d02c',
  grass: '#7ac74c',
  ice: '#96d9d6',
  fighting: '#c22e28',
  poison: '#a33ea1',
  ground: '#e0c068',
  flying: '#a98ff3',
  psychic: '#f95587',
  bug: '#a6b91a',
  rock: '#b6a136',
  ghost: '#735797',
  dragon: '#6f35fc',
  dark: '#705746',
  steel: '#b7b7ce',
  fairy: '#d685ad',
}

export function getTypeAccent(type: PokemonTypeName): string {
  return TYPE_ACCENT[type]
}
