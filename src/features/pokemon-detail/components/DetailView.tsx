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

// Sequenced content reveal — calm fade + rise, Linear/Raycast cadence.
const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06, delayChildren: 0.04 } },
}
const item = {
  hidden: { opacity: 0, y: 10 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.3, ease: [0.22, 0.61, 0.36, 1] as const },
  },
}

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
      variants={container}
      initial="hidden"
      animate="show"
      className="grid gap-8 md:grid-cols-2"
    >
      {/* Hero artwork — layered, type-tinted ambient glow for depth. */}
      <motion.div
        variants={item}
        className="relative grid place-items-center overflow-hidden rounded-2xl border border-border bg-surface p-8"
      >
        {/* Large soft type glow. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 h-[115%] w-[115%] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-50 blur-3xl"
          style={{
            background: `radial-gradient(closest-side, color-mix(in srgb, ${accent} 32%, transparent), transparent)`,
          }}
        />
        {/* Faint top light so the panel isn't flat. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(120% 80% at 50% 0%, color-mix(in srgb, var(--fg) 5%, transparent), transparent 60%)',
          }}
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, ease: [0.22, 0.61, 0.36, 1], delay: 0.1 }}
          className="relative z-10 aspect-square w-full max-w-[320px]"
        >
          <PokemonImage
            src={pokemon.imageUrl}
            alt={titleCase(pokemon.name)}
            className="size-full drop-shadow-[0_16px_28px_rgba(0,0,0,0.28)]"
          />
        </motion.div>
      </motion.div>

      {/* Info + stats. */}
      <div>
        <motion.div variants={item}>
          <p className="font-mono text-sm font-medium tracking-wider text-fg-subtle tabular">
            {formatDexId(pokemon.id)}
          </p>
          <h1 className="mt-1.5 text-4xl font-semibold tracking-tight sm:text-5xl">
            {titleCase(pokemon.name)}
          </h1>
          <div className="mt-3 flex flex-wrap gap-2">
            {pokemon.types.map((type) => (
              <TypeBadge key={type} type={type} />
            ))}
          </div>
        </motion.div>

        <motion.div variants={item} className="mt-8 grid grid-cols-3 gap-3">
          <Metric label="Height" value={formatHeight(pokemon.height)} />
          <Metric label="Weight" value={formatWeight(pokemon.weight)} />
          <Metric
            label="Base XP"
            value={pokemon.baseExperience?.toString() ?? '—'}
          />
        </motion.div>

        <motion.section variants={item} className="mt-8">
          <SectionHeading>Abilities</SectionHeading>
          <ul className="mt-3 flex flex-wrap gap-2">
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
        </motion.section>

        <motion.section variants={item} className="mt-8">
          <SectionHeading>Base Stats</SectionHeading>
          <div className="mt-3.5 space-y-3">
            {pokemon.stats.map((stat, i) => (
              <StatBar key={stat.name} stat={stat} accent={accent} index={i} />
            ))}
          </div>
        </motion.section>
      </div>
    </motion.div>
  )
}

function SectionHeading({ children }: { children: string }) {
  return (
    <h2 className="text-xs font-semibold tracking-[0.08em] text-fg-muted uppercase">
      {children}
    </h2>
  )
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-border bg-surface px-3.5 py-3">
      <p className="text-[11px] font-medium tracking-wide text-fg-subtle uppercase">
        {label}
      </p>
      <p className="mt-1 font-mono text-base tabular text-fg">{value}</p>
    </div>
  )
}
