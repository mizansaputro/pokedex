import { motion } from 'motion/react'
import type { PokemonStat } from '@/types/domain'

const MAX_STAT = 255

/**
 * A single base-stat row: label · track · value. The value sits at the row end
 * so the numeric column aligns cleanly. The fill uses a subtle gradient for
 * depth and animates scaleX (GPU-friendly) on mount, sequenced by `index`.
 */
export function StatBar({
  stat,
  accent,
  index = 0,
}: {
  stat: PokemonStat
  accent: string
  index?: number
}) {
  const pct = Math.round((stat.value / MAX_STAT) * 100)
  return (
    <div className="flex items-center gap-3">
      <span className="w-16 shrink-0 text-sm text-fg-muted">{stat.label}</span>
      <div className="h-2 flex-1 overflow-hidden rounded-full bg-surface-2">
        <motion.div
          className="h-full origin-left rounded-full"
          style={{
            width: `${pct}%`,
            background: `linear-gradient(90deg, color-mix(in srgb, ${accent} 65%, transparent), ${accent})`,
          }}
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.5, ease: [0.22, 0.61, 0.36, 1], delay: 0.1 + index * 0.05 }}
        />
      </div>
      <span className="w-9 shrink-0 text-right font-mono text-sm tabular text-fg">
        {stat.value}
      </span>
    </div>
  )
}
