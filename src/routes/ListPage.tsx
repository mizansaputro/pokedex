import { Container } from '@/components/layout/Container'

/** Placeholder — the infinite list + filter land in the Day 2/3 commits. */
export function ListPage() {
  return (
    <Container className="py-20">
      <h1 className="text-4xl font-semibold tracking-tight">Pokédex</h1>
      <p className="mt-3 max-w-prose text-fg-muted">
        Browse, search and filter Pokémon. List and filters coming next.
      </p>
    </Container>
  )
}
