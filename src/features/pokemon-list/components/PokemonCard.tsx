import type { MouseEvent } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import type { Pokemon } from '@/types/domain'
import { PokemonImage } from '@/components/ui/PokemonImage'
import { TypeBadge } from '@/components/ui/TypeBadge'
import { formatDexId, titleCase } from '@/utils/format'
import { getTypeAccent } from '@/utils/typeColors'

const MotionLink = motion.create(Link)

/**
 * Premium Pokémon card. A subtle type-tinted spotlight follows the cursor and
 * the card lifts 2px on hover (DESIGN.md card spec). All motion respects
 * prefers-reduced-motion via the global MotionConfig. The entrance/stagger is
 * owned by the wrapping grid item (PokemonGrid).
 */
export function PokemonCard({ pokemon }: { pokemon: Pokemon }) {
  const accent = pokemon.types[0] ? getTypeAccent(pokemon.types[0]) : 'var(--accent)'

  function handleMouseMove(event: MouseEvent<HTMLAnchorElement>) {
    const rect = event.currentTarget.getBoundingClientRect()
    event.currentTarget.style.setProperty('--x', `${event.clientX - rect.left}px`)
    event.currentTarget.style.setProperty('--y', `${event.clientY - rect.top}px`)
  }

  return (
    <MotionLink
      to={`/pokemon/${pokemon.name}`}
      whileHover={{ y: -2 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
      onMouseMove={handleMouseMove}
      style={{ '--spot': accent } as React.CSSProperties}
      className="group relative flex h-full flex-col overflow-hidden rounded-lg border border-border bg-surface p-3 transition-[box-shadow,border-color] duration-200 hover:border-border-strong hover:shadow-[0_8px_30px_-12px_rgba(0,0,0,0.25)]"
    >
      {/* Cursor-following spotlight, tinted by the primary type. */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-200 group-hover:opacity-100"
        style={{
          background:
            'radial-gradient(220px circle at var(--x) var(--y), color-mix(in srgb, var(--spot) 18%, transparent), transparent 70%)',
        }}
      />

      <span className="relative z-10 font-mono text-xs text-fg-subtle tabular">
        {formatDexId(pokemon.id)}
      </span>

      <div className="relative z-10 mt-2 grid aspect-square w-full place-items-center rounded-md bg-surface-2/50">
        <PokemonImage
          src={pokemon.imageUrl}
          alt={titleCase(pokemon.name)}
          className="size-[78%] transition-transform duration-200 group-hover:scale-[1.06]"
        />
      </div>

      <h3 className="relative z-10 mt-1 text-[15px] font-semibold tracking-tight text-fg">
        {titleCase(pokemon.name)}
      </h3>

      <div className="relative z-10 mt-2 flex flex-wrap gap-1.5">
        {pokemon.types.map((type) => (
          <TypeBadge key={type} type={type} />
        ))}
      </div>
    </MotionLink>
  )
}
