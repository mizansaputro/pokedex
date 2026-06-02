/** Pure formatting helpers. Fully unit-testable, no side effects. */

/** Pads a Pokémon id to the conventional 4-digit dex form, e.g. 25 → "#0025". */
export function formatDexId(id: number): string {
  return `#${String(id).padStart(4, '0')}`
}

/** Title-cases a kebab/space-separated name, e.g. "mr-mime" → "Mr Mime". */
export function titleCase(value: string): string {
  return value
    .split(/[-\s]/)
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')
}

/** PokeAPI returns height in decimetres; display in metres. */
export function formatHeight(decimetres: number): string {
  return `${(decimetres / 10).toFixed(1)} m`
}

/** PokeAPI returns weight in hectograms; display in kilograms. */
export function formatWeight(hectograms: number): string {
  return `${(hectograms / 10).toFixed(1)} kg`
}

/** Maps a raw stat key to a readable label, e.g. "special-attack" → "Sp. Atk". */
const STAT_LABELS: Record<string, string> = {
  hp: 'HP',
  attack: 'Attack',
  defense: 'Defense',
  'special-attack': 'Sp. Atk',
  'special-defense': 'Sp. Def',
  speed: 'Speed',
}

export function formatStatLabel(statKey: string): string {
  return STAT_LABELS[statKey] ?? titleCase(statKey)
}
