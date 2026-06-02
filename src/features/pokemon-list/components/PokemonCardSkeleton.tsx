import { Skeleton } from '@/components/ui/Skeleton'

/** Skeleton that mirrors PokemonCard's layout to avoid load-time layout shift. */
export function PokemonCardSkeleton() {
  return (
    <div className="flex flex-col rounded-lg border border-border bg-surface p-3">
      <Skeleton className="h-4 w-10" />
      <Skeleton className="mx-auto my-3 aspect-square w-full max-w-[160px] rounded-lg" />
      <Skeleton className="h-4 w-24" />
      <div className="mt-2 flex gap-1.5">
        <Skeleton className="h-5 w-14 rounded-full" />
        <Skeleton className="h-5 w-14 rounded-full" />
      </div>
    </div>
  )
}
