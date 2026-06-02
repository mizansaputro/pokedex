import { afterEach, describe, expect, it } from 'vitest'
import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ListPage } from '@/routes/ListPage'
import { useFilterStore } from '@/stores/filterStore'
import { renderWithProviders } from '@/tests/test-utils'

afterEach(() => {
  useFilterStore.setState({ type: null })
})

describe('filter UI (TypeFilter + SearchInput)', () => {
  it('filters the list by type when a type tab is clicked', async () => {
    const user = userEvent.setup()
    renderWithProviders(<ListPage />)

    // Browse mode renders the first page first.
    expect(await screen.findByText('Bulbasaur')).toBeInTheDocument()

    await user.click(await screen.findByRole('button', { name: 'Electric' }))

    // List switches to the electric type index.
    expect(await screen.findByText('Pikachu')).toBeInTheDocument()
    expect(screen.getByText('Voltorb')).toBeInTheDocument()
    await waitFor(() =>
      expect(screen.queryByText('Bulbasaur')).not.toBeInTheDocument(),
    )
    // The clicked tab is marked active for assistive tech.
    expect(screen.getByRole('button', { name: 'Electric' })).toHaveAttribute(
      'aria-pressed',
      'true',
    )
  })

  it('narrows the list as the user types a name search', async () => {
    const user = userEvent.setup()
    renderWithProviders(<ListPage />)

    await screen.findByText('Bulbasaur')

    await user.type(
      screen.getByRole('searchbox', { name: /search pokémon/i }),
      'char',
    )

    // Debounced (350ms) → URL → query, so allow extra time to settle.
    await waitFor(
      () => expect(screen.queryByText('Bulbasaur')).not.toBeInTheDocument(),
      { timeout: 2500 },
    )
    expect(screen.getByText('Charmander')).toBeInTheDocument()
  })

  it('clears the search with the clear button and restores focus', async () => {
    const user = userEvent.setup()
    renderWithProviders(<ListPage />, { route: '/?search=char' })

    // Starts in search mode (from the URL).
    await waitFor(
      () => expect(screen.queryByText('Bulbasaur')).not.toBeInTheDocument(),
      { timeout: 2500 },
    )

    await user.click(screen.getByRole('button', { name: 'Clear search' }))

    // Back to the full browse list; focus returns to the input.
    expect(await screen.findByText('Bulbasaur')).toBeInTheDocument()
    expect(screen.getByRole('searchbox', { name: /search pokémon/i })).toHaveFocus()
  })
})
