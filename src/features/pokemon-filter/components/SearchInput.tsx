import { useFilterStore } from '@/stores/filterStore'

/** Controlled search box that narrows the loaded list by name. */
export function SearchInput() {
  const search = useFilterStore((s) => s.search)
  const setSearch = useFilterStore((s) => s.setSearch)

  return (
    <div className="relative w-full sm:max-w-xs">
      <span className="pointer-events-none absolute inset-y-0 left-3 grid place-items-center text-fg-subtle">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          <circle cx="11" cy="11" r="7" />
          <path d="m21 21-4.3-4.3" />
        </svg>
      </span>
      <label htmlFor="pokemon-search" className="sr-only">
        Search Pokémon by name
      </label>
      <input
        id="pokemon-search"
        type="search"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search by name…"
        autoComplete="off"
        className="h-10 w-full rounded-md border border-border bg-surface pl-9 pr-3 text-sm text-fg placeholder:text-fg-subtle focus:border-border-strong focus:outline-none"
      />
    </div>
  )
}
