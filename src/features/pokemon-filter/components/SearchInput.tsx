import { useEffect, useRef, useState } from 'react'
import { useIsFetching } from '@tanstack/react-query'
import { useSearchParam } from '../hooks/useSearchParam'
import { useDebouncedValue } from '@/hooks/useDebouncedValue'
import { pokemonListKeys } from '@/features/pokemon-list/hooks/usePokemonList'

/**
 * Search box with debounced URL sync. The input stays instantly responsive
 * (local state) while the committed term lands in `?search=` after a pause, so
 * the list query only runs when the user stops typing. Includes a clear button,
 * ESC-to-clear, an in-flight spinner and a "/" focus shortcut.
 */
export function SearchInput() {
  const [urlSearch, setUrlSearch] = useSearchParam()
  const [value, setValue] = useState(urlSearch)
  const debounced = useDebouncedValue(value.trim(), 350)
  const inputRef = useRef<HTMLInputElement>(null)
  // Tracks our own last URL write so external navigation (back/forward) can be
  // told apart from our debounced writes — prevents clobbering mid-typing.
  const lastWritten = useRef(urlSearch)

  // Commit the debounced value to the URL.
  useEffect(() => {
    if (debounced === lastWritten.current) return
    lastWritten.current = debounced
    setUrlSearch(debounced)
  }, [debounced, setUrlSearch])

  // Reflect external URL changes (back/forward, shared link) into the input.
  useEffect(() => {
    if (urlSearch !== lastWritten.current) {
      lastWritten.current = urlSearch
      setValue(urlSearch)
    }
  }, [urlSearch])

  // A search query is fetching (scoped: only the active list query, which is
  // the search query whenever there's a term).
  const fetching = useIsFetching({ queryKey: pokemonListKeys.all }) > 0
  const hasText = value.length > 0
  const isSettling = value.trim() !== urlSearch
  const isSearching = hasText && (isSettling || fetching)

  function clear() {
    setValue('')
    inputRef.current?.focus()
  }

  // "/" focuses search from anywhere; ESC clears while focused.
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
        type="text"
        role="searchbox"
        inputMode="search"
        enterKeyHint="search"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Escape' && hasText) {
            e.preventDefault()
            clear()
          }
        }}
        placeholder="Search Pokémon by name…"
        autoComplete="off"
        autoCorrect="off"
        spellCheck={false}
        aria-busy={isSearching}
        className="h-11 w-full rounded-lg border border-border bg-surface pl-10 pr-12 text-sm text-fg transition-colors placeholder:text-fg-subtle hover:border-border-strong focus:border-border-strong focus:outline-none focus-visible:ring-2 focus-visible:ring-ring/60"
      />

      <div className="absolute inset-y-0 right-2.5 flex items-center">
        {isSearching ? (
          <span
            role="status"
            aria-label="Searching"
            className="size-4 animate-spin rounded-full border-2 border-border border-t-fg-muted"
          />
        ) : hasText ? (
          <button
            type="button"
            onClick={clear}
            aria-label="Clear search"
            className="grid size-7 place-items-center rounded-md text-fg-subtle transition-colors hover:bg-surface-2 hover:text-fg"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        ) : (
          <kbd
            aria-hidden="true"
            className="pointer-events-none hidden h-5 items-center rounded border border-border bg-surface-2 px-1.5 font-mono text-[11px] text-fg-subtle sm:flex"
          >
            /
          </kbd>
        )}
      </div>
    </div>
  )
}
