import { useParams } from 'react-router-dom'
import { Container } from '@/components/layout/Container'

/** Placeholder — the full detail layout lands in the Day 2 commits. */
export function DetailPage() {
  const { name } = useParams<{ name: string }>()
  return (
    <Container className="py-20">
      <h1 className="text-3xl font-semibold tracking-tight capitalize">{name}</h1>
      <p className="mt-3 text-fg-muted">Detail view coming next.</p>
    </Container>
  )
}
