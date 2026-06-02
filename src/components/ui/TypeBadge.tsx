import type { PokemonTypeName } from '@/types/domain'
import { getTypeAccent } from '@/utils/typeColors'
import { titleCase } from '@/utils/format'

/**
 * Small type pill. The type accent appears only as a low-opacity fill + text
 * color (DESIGN.md: type color is an accent, never dominant). The readable
 * label is always present, so color is never the sole signal (a11y).
 */
export function TypeBadge({ type }: { type: PokemonTypeName }) {
  const accent = getTypeAccent(type)
  return (
    <span
      className="inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-medium tracking-wide uppercase"
      style={{ backgroundColor: `${accent}24`, color: accent }}
    >
      {titleCase(type)}
    </span>
  )
}
