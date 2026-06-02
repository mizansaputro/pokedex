import { motion } from 'motion/react'

/**
 * Hero with a single, calm spotlight glow (DESIGN.md: one accent per surface).
 * Content fades + lifts in on load; the glow is decorative and aria-hidden.
 */
export function ListHero() {
  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-72 w-[640px] max-w-[120%] -translate-x-1/2 rounded-full opacity-60 blur-3xl"
        style={{
          background:
            'radial-gradient(closest-side, color-mix(in srgb, var(--ring) 22%, transparent), transparent)',
        }}
      />
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25, ease: 'easeOut' }}
        className="relative py-14 text-center sm:py-20"
      >
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
          Pokédex
        </h1>
        <p className="mx-auto mt-3 max-w-md text-balance text-fg-muted">
          Explore every Pokémon — browse the full index, filter by type, and dive
          into detailed stats.
        </p>
      </motion.div>
    </section>
  )
}
