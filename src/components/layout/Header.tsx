import { Link } from 'react-router-dom'
import { Container } from './Container'
import { ThemeToggle } from '@/components/ThemeToggle'

/** Sticky top bar with a hairline bottom border. */
export function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-border bg-bg/80 backdrop-blur-md">
      <Container className="flex h-16 items-center justify-between">
        <Link
          to="/"
          className="flex items-center gap-2 text-[15px] font-semibold tracking-tight text-fg"
        >
          <span className="grid size-6 place-items-center rounded-md bg-accent text-accent-fg text-xs font-bold">
            P
          </span>
          Pokédex
        </Link>
        <ThemeToggle />
      </Container>
    </header>
  )
}
