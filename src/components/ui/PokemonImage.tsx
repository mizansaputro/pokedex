import { useState } from 'react'
import { cn } from '@/utils/cn'

/**
 * Lazy-loaded Pokémon artwork with a graceful fallback. If the image fails
 * (some dex entries lack official artwork), we show a calm placeholder glyph
 * instead of a broken image. `alt` is always meaningful for screen readers.
 */
export function PokemonImage({
  src,
  alt,
  className,
}: {
  src: string
  alt: string
  className?: string
}) {
  const [failed, setFailed] = useState(false)

  if (failed) {
    return (
      <div
        role="img"
        aria-label={`${alt} (artwork unavailable)`}
        className={cn(
          'grid place-items-center text-fg-subtle',
          className,
        )}
      >
        <svg width="40%" height="40%" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18M12 3a14 14 0 0 1 0 18" />
        </svg>
      </div>
    )
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
      className={cn('object-contain', className)}
    />
  )
}
