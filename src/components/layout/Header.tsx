import { Link } from '@tanstack/react-router'
import { motion } from 'motion/react'
import { Container } from './Container'
import { ThemeToggle } from '@/components/ThemeToggle'
import { useScrolled } from '@/hooks/useScrolled'

/**
 * Scroll-aware sticky navbar. At the top it's lightweight (transparent, no
 * border). Once scrolled it gains a glass surface (blur) + hairline border via
 * an absolutely-positioned layer whose opacity animates — transform/opacity
 * only, height stays fixed, so there's no layout shift.
 */
export function Header() {
  const scrolled = useScrolled(40)

  return (
    <header className="sticky top-0 z-30">
      <motion.div
        aria-hidden="true"
        initial={false}
        animate={{ opacity: scrolled ? 1 : 0 }}
        transition={{ duration: 0.25, ease: 'easeOut' }}
        className="absolute inset-0 border-b border-border bg-bg/70 backdrop-blur-md"
      />
      <Container className="relative flex h-16 items-center justify-between">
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
