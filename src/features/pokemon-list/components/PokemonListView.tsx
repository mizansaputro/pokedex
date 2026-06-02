import { useMemo } from 'react'
import { usePokemonList } from '../hooks/usePokemonList'
import { PokemonCard } from './PokemonCard'
import { PokemonCardSkeleton } from './PokemonCardSkeleton'
import { PokemonGrid, PokemonGridItem } from './PokemonGrid'
import { EmptyState, ErrorState } from '@/components/ui/states'
import { useIntersectionObserver } from '@/hooks/useIntersectionObserver'
import { useFilterStore } from '@/stores/filterStore'
import { useSearchParam } from '@/features/pokemon-filter/hooks/useSearchParam'
import { PAGE_SIZE } from '@/services/pokemonService'
import { cn } from '@/utils/cn'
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
  const [urlSearch, setSearch] = useSearchParam()
  const search = urlSearch.trim()

  const {
    data,
    isPending,
    isError,
    isPlaceholderData,
    refetch,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = usePokemonList({ type, search })

  const items = useMemo<Pokemon[]>(
    () => data?.pages.flatMap((page) => page.items) ?? [],
    [data],
  )
  const total = data?.pages[0]?.total ?? 0

  const sentinelRef = useIntersectionObserver(
    () => {
      if (hasNextPage && !isFetchingNextPage) void fetchNextPage()
    },
    { enabled: hasNextPage },
  )

  // First-ever load (no cached data to show): skeletons.
  if (isPending) return <SkeletonGrid />
  if (isError) {
    return <ErrorState onRetry={() => void refetch()} />
  }

  if (items.length === 0) {
    return search ? (
      <EmptyState
        title={`No Pokémon match “${search}”`}
        description="Check the spelling or try another name."
        action={
          <button
            type="button"
            onClick={() => setSearch('')}
            className="rounded-md border border-border bg-surface px-4 py-2 text-sm font-medium text-fg transition-colors hover:bg-surface-2"
          >
            Clear search
          </button>
        }
      />
    ) : (
      <EmptyState />
    )
  }

  return (
    <div className="space-y-4">
      <p role="status" aria-live="polite" className="text-sm text-fg-muted tabular">
        {search
          ? `${total} ${total === 1 ? 'result' : 'results'} for “${search}”`
          : `${total.toLocaleString()} Pokémon`}
      </p>

      {/* Dim (don't unmount) previous results while the next search loads, so
          there's no skeleton flash or layout shift. */}
      <div
        className={cn(
          'transition-opacity duration-200',
          isPlaceholderData ? 'opacity-50' : 'opacity-100',
        )}
      >
        {/* One collection: next-page skeletons are injected as trailing items
            in the SAME grid, in the exact slots the incoming Pokémon will fill.
            Rendering PAGE_SIZE of them means each is swapped 1:1 for a real card
            when the page resolves — no layout shift, no separate section. */}
        <PokemonGrid>
          {items.map((pokemon) => (
            <PokemonGridItem key={pokemon.id}>
              <PokemonCard pokemon={pokemon} />
            </PokemonGridItem>
          ))}
          {isFetchingNextPage
            ? Array.from({ length: PAGE_SIZE }).map((_, i) => (
                <li key={`loading-${i}`} aria-hidden="true">
                  <PokemonCardSkeleton />
                </li>
              ))
            : null}
        </PokemonGrid>
      </div>

      {/* Subtle continuation feedback near the sentinel. The grid skeletons are
          decorative (aria-hidden); this polite status announces to screen
          readers without disrupting navigation. */}
      <div className="pt-1 text-center text-sm text-fg-subtle">
        {isFetchingNextPage ? (
          <p role="status" className="inline-flex items-center gap-2">
            <span className="size-1.5 animate-pulse rounded-full bg-fg-subtle" />
            Loading more Pokémon…
          </p>
        ) : !hasNextPage ? (
          <p>You’ve reached the end — {total.toLocaleString()} Pokémon</p>
        ) : null}
      </div>

      {/* Infinite-scroll trigger. */}
      <div ref={sentinelRef} aria-hidden="true" className="h-px" />
    </div>
  )
}
