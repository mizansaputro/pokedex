import { describe, expect, it } from 'vitest'
import { http, HttpResponse } from 'msw'
import { screen } from '@testing-library/react'
import { DetailView } from './components/DetailView'
import { server } from '@/tests/mocks/server'
import { renderWithProviders } from '@/tests/test-utils'

describe('DetailView', () => {
  it('renders stats, abilities and accessible artwork', async () => {
    renderWithProviders(<DetailView name="pikachu" />)

    expect(await screen.findByRole('heading', { name: 'Pikachu' })).toBeInTheDocument()
    // Stats and abilities from the fixture.
    expect(screen.getByText('HP')).toBeInTheDocument()
    expect(screen.getByText('Speed')).toBeInTheDocument()
    expect(screen.getByText('Static')).toBeInTheDocument()
    // Hidden ability is flagged.
    expect(screen.getByText('(hidden)')).toBeInTheDocument()
    // Artwork has a meaningful alt.
    expect(screen.getByRole('img', { name: 'Pikachu' })).toBeInTheDocument()
  })

  it('shows an error state with retry when the Pokémon is missing', async () => {
    server.use(
      http.get('https://pokeapi.co/api/v2/pokemon/:name', () =>
        HttpResponse.json({ message: 'Not Found' }, { status: 404 }),
      ),
    )

    renderWithProviders(<DetailView name="missingno" />)

    expect(
      await screen.findByText("Couldn't load this Pokémon"),
    ).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Retry' })).toBeInTheDocument()
  })
})
