import { motion } from 'motion/react'
import { useTypes } from '../hooks/useTypes'
import { useFilterStore } from '@/stores/filterStore'
import type { PokemonType, PokemonTypeName } from '@/types/domain'
import { Skeleton } from '@/components/ui/Skeleton'
import { getTypeAccent } from '@/utils/typeColors'
import { cn } from '@/utils/cn'

/**
 * Type filter as a horizontally scrollable row of pills with an animated
 * active indicator (shared layout). Keyboard-operable; the active type is
 * announced via aria-pressed. Falls back to skeletons while loading.
 */
export function TypeFilter() {
  const { data: types, isPending, isError } = useTypes()
  const active = useFilterStore((s) => s.type)
  const setType = useFilterStore((s) => s.setType)

  if (isError) return null // filter is an enhancement; the list still works
  if (isPending) {
    return (
      <div className="flex gap-2 overflow-hidden">
        {Array.from({ length: 8 }).map((_, i) => (
          <Skeleton key={i} className="h-8 w-20 shrink-0 rounded-full" />
        ))}
      </div>
    )
  }

  return (
    <div
      role="group"
      aria-label="Filter by type"
      className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
    >
      <Pill label="All" selected={active === null} onClick={() => setType(null)} />
      {types.map((type: PokemonType) => (
        <Pill
          key={type.name}
          label={type.label}
          selected={active === type.name}
          accent={getTypeAccent(type.name)}
          onClick={() => setType(toggle(active, type.name))}
        />
      ))}
    </div>
  )
}

function toggle(
  active: PokemonTypeName | null,
  next: PokemonTypeName,
): PokemonTypeName | null {
  return active === next ? null : next
}

function Pill({
  label,
  selected,
  accent,
  onClick,
}: {
  label: string
  selected: boolean
  accent?: string
  onClick: () => void
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={cn(
        'relative shrink-0 rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors',
        selected ? 'text-fg' : 'text-fg-muted hover:text-fg',
      )}
    >
      {selected ? (
        <motion.span
          layoutId="active-type-pill"
          transition={{ type: 'spring', stiffness: 400, damping: 32 }}
          className="absolute inset-0 rounded-full border border-border bg-surface-2"
          style={accent ? { boxShadow: `inset 0 0 0 1px ${accent}40` } : undefined}
        />
      ) : null}
      <span className="relative z-10">{label}</span>
    </button>
  )
}
