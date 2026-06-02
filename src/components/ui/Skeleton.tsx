import { cn } from '@/utils/cn'

/** Base shimmer block. Compose into skeletons that mirror final layout. */
export function Skeleton({ className }: { className?: string }) {
  return (
    <div
      className={cn('animate-pulse rounded-md bg-surface-2', className)}
      aria-hidden="true"
    />
  )
}
