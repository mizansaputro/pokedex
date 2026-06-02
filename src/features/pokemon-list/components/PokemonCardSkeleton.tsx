import { Skeleton } from '@/components/ui/Skeleton'

/**
 * Skeleton that mirrors PokemonCard's box model EXACTLY (same wrapper, image
 * well size, and vertical margins) and fills its grid cell via `h-full`, so a
 * skeleton sitting next to a real card in the same row has identical height —
 * no layout shift or misalignment.
 */
export function PokemonCardSkeleton() {
  return (
    <div className="flex h-full flex-col rounded-lg border border-border bg-surface p-3">
      <Skeleton className="h-4 w-10" />
      <Skeleton className="mt-2 aspect-square w-full rounded-md" />
      <Skeleton className="mt-1 h-5 w-24" />
      <div className="mt-2 flex gap-1.5">
        <Skeleton className="h-[18px] w-14 rounded-full" />
        <Skeleton className="h-[18px] w-14 rounded-full" />
      </div>
    </div>
  )
}
