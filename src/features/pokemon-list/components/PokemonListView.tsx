import { useMemo } from 'react'
import { usePokemonList } from '../hooks/usePokemonList'
import { PokemonCard } from './PokemonCard'
import { PokemonCardSkeleton } from './PokemonCardSkeleton'
import { PokemonGrid, PokemonGridItem } from './PokemonGrid'
import { EmptyState, ErrorState } from '@/components/ui/states'
import { useIntersectionObserver } from '@/hooks/useIntersectionObserver'
import { useFilterStore } from '@/stores/filterStore'
import { PAGE_SIZE } from '@/services/pokemonService'
import type { Pokemon } from '@/types/domain'

function SkeletonGrid({ count = PAGE_SIZE }: { count?: number }) {
  return (
    <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
      {Array.from({ length: count }).map((_, i) => (
        <li key={i}>
          <PokemonCardSkeleton />
        </li>
      ))}
    </ul>
  )
}

export function PokemonListView() {
  const type = useFilterStore((s) => s.type)
  const search = useFilterStore((s) => s.search.trim().toLowerCase())

  const {
    data,
    isPending,
    isError,
    refetch,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = usePokemonList(type)

  const items = useMemo<Pokemon[]>(
    () => data?.pages.flatMap((page) => page.items) ?? [],
    [data],
  )

  // Local search narrows the already-loaded set by name (instant, no refetch).
  const visible = useMemo(
    () => (search ? items.filter((p) => p.name.includes(search)) : items),
    [items, search],
  )

  const sentinelRef = useIntersectionObserver(
    () => {
      if (hasNextPage && !isFetchingNextPage) void fetchNextPage()
    },
    // Pause auto-loading while a name search is active (search is client-side).
    { enabled: hasNextPage && !search },
  )

  const total = data?.pages[0]?.total ?? 0

  if (isPending) return <SkeletonGrid />
  if (isError) return <ErrorState onRetry={() => void refetch()} />

  if (visible.length === 0) {
    return search ? (
      <EmptyState
        title={`No Pokémon match “${search}”`}
        description="Try a different name or clear your search."
      />
    ) : (
      <EmptyState />
    )
  }

  return (
    <div className="space-y-4">
      <p
        aria-live="polite"
        className="text-sm text-fg-muted tabular"
      >
        {search
          ? `${visible.length} ${visible.length === 1 ? 'result' : 'results'}`
          : `${total.toLocaleString()} Pokémon`}
      </p>

      <PokemonGrid>
        {visible.map((pokemon) => (
          <PokemonGridItem key={pokemon.id}>
            <PokemonCard pokemon={pokemon} />
          </PokemonGridItem>
        ))}
      </PokemonGrid>

      {isFetchingNextPage ? <SkeletonGrid count={PAGE_SIZE / 2} /> : null}

      {/* Infinite-scroll trigger. */}
      <div ref={sentinelRef} aria-hidden="true" className="h-px" />
    </div>
  )
}
