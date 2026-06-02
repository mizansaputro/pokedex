import { motion, useScroll, useTransform } from "motion/react";

/**
 * Hero with a single calm spotlight glow (DESIGN.md: one accent per surface).
 * The content fades + lifts in on load, then "collapses" as the page scrolls —
 * driven by scroll-linked motion values (opacity/scale/translateY only, so it's
 * GPU-composited and never reflows the layout).
 */
export function ListHero() {
  const { scrollY } = useScroll();
  const opacity = useTransform(scrollY, [0, 90], [1, 0]);
  const y = useTransform(scrollY, [0, 90], [0, -12]);
  const scale = useTransform(scrollY, [0, 90], [1, 0.985]);

  return (
    <section className="relative overflow-hidden">
      <motion.div
        aria-hidden="true"
        style={{ opacity }}
        className="pointer-events-none absolute -top-20 left-1/2 h-56 w-140 max-w-[120%] -translate-x-1/2 rounded-full opacity-50 blur-3xl"
      >
        <div
          className="size-full rounded-full"
          style={{
            background:
              "radial-gradient(closest-side, color-mix(in srgb, var(--ring) 22%, transparent), transparent)",
          }}
        />
      </motion.div>

      {/* Entrance (mount) is the outer layer; scroll-collapse is the inner one,
          so the two opacity sources never fight. */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
      >
        <motion.div
          style={{ opacity, y, scale }}
          className="relative origin-top py-9 text-center will-change-transform sm:py-12"
        >
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Pokédex
          </h1>
          <p className="mx-auto mt-2.5 max-w-md text-balance text-sm text-fg-muted sm:text-base">
            Explore every Pokémon — browse the full index, filter by type, and
            dive into detailed stats.
          </p>
        </motion.div>
      </motion.div>
    </section>
  );
}
