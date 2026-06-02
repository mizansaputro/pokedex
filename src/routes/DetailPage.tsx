import { Link, useParams } from 'react-router-dom'
import { Container } from '@/components/layout/Container'
import { DetailView } from '@/features/pokemon-detail'

export function DetailPage() {
  const { name } = useParams<{ name: string }>()

  return (
    <Container className="py-8">
      <Link
        to="/"
        className="group mb-6 inline-flex items-center gap-1.5 text-sm text-fg-muted transition-colors hover:text-fg"
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className="transition-transform duration-200 ease-out group-hover:-translate-x-0.5"
        >
          <path d="m15 18-6-6 6-6" />
        </svg>
        Back to Pokédex
      </Link>

      {name ? <DetailView name={name} /> : null}
    </Container>
  )
}
