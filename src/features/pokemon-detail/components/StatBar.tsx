import { motion } from 'motion/react'
import type { PokemonStat } from '@/types/domain'

const MAX_STAT = 255

/** A single base-stat row with a track + width-animated fill. */
export function StatBar({ stat, accent }: { stat: PokemonStat; accent: string }) {
  const pct = Math.round((stat.value / MAX_STAT) * 100)
  return (
    <div className="flex items-center gap-3">
      <span className="w-16 shrink-0 text-sm text-fg-muted">{stat.label}</span>
      <span className="w-10 shrink-0 text-right font-mono text-sm tabular text-fg">
        {stat.value}
      </span>
      <div className="h-2 flex-1 overflow-hidden rounded-full bg-surface-2">
        {/* Animate scaleX (GPU-friendly) rather than width to avoid layout
            thrash — see performance-reviewer. */}
        <motion.div
          className="h-full origin-left rounded-full"
          style={{ backgroundColor: accent, width: `${pct}%` }}
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
        />
      </div>
    </div>
  )
}
