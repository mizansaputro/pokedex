import { motion } from 'motion/react'
import { Container } from '@/components/layout/Container'
import { ListHero, PokemonListView } from '@/features/pokemon-list'
import { SearchInput, TypeFilter } from '@/features/pokemon-filter'
import { useOnlineStatus } from '@/hooks/useOnlineStatus'
import { useScrolled } from '@/hooks/useScrolled'

export function ListPage() {
  const online = useOnlineStatus()
  const scrolled = useScrolled(40)

  return (
    <Container className="pb-20">
      <ListHero />

      {/* Sticky search + filter. At the top it floats borderless; once scrolled
          it firms into a glass bar (blur + hairline border) via an opacity-only
          layer — padding stays fixed, so no layout shift. */}
      <div className="sticky top-16 z-20 -mx-4 mb-6 px-4 py-3 sm:-mx-6 sm:px-6">
        <motion.div
          aria-hidden="true"
          initial={false}
          animate={{ opacity: scrolled ? 1 : 0 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          className="absolute inset-0 border-b border-border bg-bg/70 backdrop-blur-md"
        />
        <div className="relative space-y-3">
          <SearchInput />
          <TypeFilter />
        </div>
      </div>

      {!online ? (
        <div
          role="status"
          className="mb-4 rounded-lg border border-border bg-surface-2 px-4 py-2.5 text-sm text-fg-muted"
        >
          You’re offline — showing cached results. We’ll refresh automatically
          when you’re back online.
        </div>
      ) : null}

      <PokemonListView />
    </Container>
  )
}
