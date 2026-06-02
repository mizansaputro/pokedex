import { motion } from 'motion/react'
import { usePokemonDetail } from '../hooks/usePokemonDetail'
import { DetailSkeleton } from './DetailSkeleton'
import { StatBar } from './StatBar'
import { PokemonImage } from '@/components/ui/PokemonImage'
import { TypeBadge } from '@/components/ui/TypeBadge'
import { ErrorState } from '@/components/ui/states'
import {
  formatDexId,
  formatHeight,
  formatWeight,
  titleCase,
} from '@/utils/format'
import { getTypeAccent } from '@/utils/typeColors'

export function DetailView({ name }: { name: string }) {
  const { data: pokemon, isPending, isError, refetch } = usePokemonDetail(name)

  if (isPending) return <DetailSkeleton />
  if (isError || !pokemon) {
    return (
      <ErrorState
        title="Couldn't load this Pokémon"
        description="We couldn't find details for this Pokémon. Please try again."
        onRetry={() => void refetch()}
      />
    )
  }

  const accent = pokemon.types[0] ? getTypeAccent(pokemon.types[0]) : 'var(--accent)'

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
      className="grid gap-8 md:grid-cols-2"
    >
      {/* Hero artwork with a single type-tinted glow behind it. */}
      <div className="relative grid place-items-center rounded-xl border border-border bg-surface p-6">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-60"
          style={{
            background: `radial-gradient(closest-side, color-mix(in srgb, ${accent} 22%, transparent), transparent)`,
          }}
        />
        <PokemonImage
          src={pokemon.imageUrl}
          alt={titleCase(pokemon.name)}
          className="relative z-10 aspect-square w-full max-w-[320px]"
        />
      </div>

      {/* Info + stats. */}
      <div>
        <p className="font-mono text-sm text-fg-subtle tabular">
          {formatDexId(pokemon.id)}
        </p>
        <h1 className="mt-1 text-3xl font-semibold tracking-tight sm:text-4xl">
          {titleCase(pokemon.name)}
        </h1>

        <div className="mt-3 flex flex-wrap gap-2">
          {pokemon.types.map((type) => (
            <TypeBadge key={type} type={type} />
          ))}
        </div>

        <dl className="mt-6 grid grid-cols-3 gap-4 rounded-lg border border-border bg-surface p-4">
          <Fact label="Height" value={formatHeight(pokemon.height)} />
          <Fact label="Weight" value={formatWeight(pokemon.weight)} />
          <Fact
            label="Base XP"
            value={pokemon.baseExperience?.toString() ?? '—'}
          />
        </dl>

        <section className="mt-6">
          <h2 className="text-sm font-semibold tracking-wide text-fg-muted uppercase">
            Abilities
          </h2>
          <ul className="mt-2 flex flex-wrap gap-2">
            {pokemon.abilities.map((ability) => (
              <li
                key={ability.name}
                className="rounded-md border border-border bg-surface-2 px-2.5 py-1 text-sm text-fg"
              >
                {ability.name}
                {ability.isHidden ? (
                  <span className="ml-1.5 text-xs text-fg-subtle">(hidden)</span>
                ) : null}
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-6">
          <h2 className="text-sm font-semibold tracking-wide text-fg-muted uppercase">
            Base Stats
          </h2>
          <div className="mt-3 space-y-2.5">
            {pokemon.stats.map((stat) => (
              <StatBar key={stat.name} stat={stat} accent={accent} />
            ))}
          </div>
        </section>
      </div>
    </motion.div>
  )
}

function Fact({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-xs text-fg-subtle">{label}</dt>
      <dd className="mt-0.5 font-mono text-sm tabular text-fg">{value}</dd>
    </div>
  )
}
