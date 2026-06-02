import { afterEach, describe, expect, it } from 'vitest'
import { screen, waitFor } from '@testing-library/react'
import { PokemonListView } from './components/PokemonListView'
import { useFilterStore } from '@/stores/filterStore'
import {
  renderWithProviders,
  triggerIntersection,
} from '@/tests/test-utils'

afterEach(() => {
  useFilterStore.setState({ type: null })
})

describe('PokemonListView', () => {
  it('renders the first page of Pokémon', async () => {
    renderWithProviders(<PokemonListView />)

    expect(await screen.findByText('Bulbasaur')).toBeInTheDocument()
    expect(screen.getByText('Charmander')).toBeInTheDocument()
    expect(screen.getByText('Pikachu')).toBeInTheDocument()
  })

  it('appends the next page when the sentinel scrolls into view', async () => {
    renderWithProviders(<PokemonListView />)
    await screen.findByText('Bulbasaur')

    triggerIntersection()

    // A second-page item (generated id range) appears alongside the first.
    expect(await screen.findByText('Pokemon 1025')).toBeInTheDocument()
    expect(screen.getByText('Bulbasaur')).toBeInTheDocument()
  })

  it('shows only matching Pokémon when filtered by type', async () => {
    useFilterStore.setState({ type: 'electric' })
    renderWithProviders(<PokemonListView />)

    expect(await screen.findByText('Pikachu')).toBeInTheDocument()
    expect(screen.getByText('Raichu')).toBeInTheDocument()
    expect(screen.getByText('Voltorb')).toBeInTheDocument()
    expect(screen.queryByText('Bulbasaur')).not.toBeInTheDocument()
  })

  it('shows an empty state when a type has no Pokémon', async () => {
    useFilterStore.setState({ type: 'water' })
    renderWithProviders(<PokemonListView />)

    expect(await screen.findByText('No Pokémon found')).toBeInTheDocument()
  })

  it('searches the full index by name (from the URL)', async () => {
    renderWithProviders(<PokemonListView />, { route: '/?search=char' })

    expect(await screen.findByText('Charmander')).toBeInTheDocument()
    await waitFor(() =>
      expect(screen.queryByText('Bulbasaur')).not.toBeInTheDocument(),
    )
  })

  it('shows a search-specific empty state when nothing matches', async () => {
    renderWithProviders(<PokemonListView />, { route: '/?search=zzzzz' })

    expect(await screen.findByText(/No Pokémon match/)).toBeInTheDocument()
    expect(
      screen.getByRole('button', { name: 'Clear search' }),
    ).toBeInTheDocument()
  })
})
