import { useEffect, useRef } from 'react'
import { useFilterStore } from '@/stores/filterStore'

/** Controlled search box that narrows the loaded list by name. */
export function SearchInput() {
  const search = useFilterStore((s) => s.search)
  const setSearch = useFilterStore((s) => s.setSearch)
  const inputRef = useRef<HTMLInputElement>(null)

  // "/" focuses search from anywhere — a familiar power-user shortcut.
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      const target = e.target as HTMLElement | null
      const typing =
        target?.tagName === 'INPUT' ||
        target?.tagName === 'TEXTAREA' ||
        target?.isContentEditable
      if (e.key === '/' && !typing) {
        e.preventDefault()
        inputRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  return (
    <div className="relative w-full">
      <span className="pointer-events-none absolute inset-y-0 left-3.5 grid place-items-center text-fg-subtle">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          <circle cx="11" cy="11" r="7" />
          <path d="m21 21-4.3-4.3" />
        </svg>
      </span>
      <label htmlFor="pokemon-search" className="sr-only">
        Search Pokémon by name
      </label>
      <input
        id="pokemon-search"
        ref={inputRef}
        type="search"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search Pokémon by name…"
        autoComplete="off"
        className="h-11 w-full rounded-lg border border-border bg-surface pl-10 pr-12 text-sm text-fg transition-colors placeholder:text-fg-subtle hover:border-border-strong focus:border-border-strong focus:outline-none focus-visible:ring-2 focus-visible:ring-ring/60"
      />
      {/* Keyboard hint — decorative, hidden from assistive tech and on touch. */}
      <kbd
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-3 my-auto hidden h-5 items-center rounded border border-border bg-surface-2 px-1.5 font-mono text-[11px] text-fg-subtle sm:flex"
      >
        /
      </kbd>
    </div>
  )
}
