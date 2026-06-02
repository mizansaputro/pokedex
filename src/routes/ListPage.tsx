import { Container } from '@/components/layout/Container'
import { ListHero, PokemonListView } from '@/features/pokemon-list'
import { SearchInput, TypeFilter } from '@/features/pokemon-filter'

export function ListPage() {
  return (
    <Container className="pb-20">
      <ListHero />

      {/* Sticky filter bar keeps search + type tabs reachable while scrolling. */}
      <div className="sticky top-16 z-20 -mx-4 mb-6 space-y-3 border-b border-border bg-bg/80 px-4 py-3 backdrop-blur-md sm:-mx-6 sm:px-6">
        <SearchInput />
        <TypeFilter />
      </div>

      <PokemonListView />
    </Container>
  )
}
