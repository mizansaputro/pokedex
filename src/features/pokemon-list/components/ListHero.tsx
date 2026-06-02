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
        className="pointer-events-none absolute -top-20 left-1/2 h-56 w-[560px] max-w-[120%] -translate-x-1/2 rounded-full opacity-50 blur-3xl"
        style={{
          background:
            'radial-gradient(closest-side, color-mix(in srgb, var(--ring) 22%, transparent), transparent)',
        }}
      />
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25, ease: 'easeOut' }}
        className="relative py-9 text-center sm:py-12"
      >
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          Pokédex
        </h1>
        <p className="mx-auto mt-2.5 max-w-md text-balance text-sm text-fg-muted sm:text-base">
          Explore every Pokémon — browse the full index, filter by type, and dive
          into detailed stats.
        </p>
      </motion.div>
    </section>
  )
}
