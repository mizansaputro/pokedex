import { describe, expect, it } from 'vitest'
import {
  extractIdFromUrl,
  officialArtworkUrl,
  resolveImageUrl,
} from './pokemonResource'

describe('pokemonResource utils', () => {
  it('extracts id from a resource url', () => {
    expect(extractIdFromUrl('https://pokeapi.co/api/v2/pokemon/25/')).toBe(25)
    expect(extractIdFromUrl('https://pokeapi.co/api/v2/pokemon/1302')).toBe(1302)
  })

  it('throws on a url without an id', () => {
    expect(() => extractIdFromUrl('https://pokeapi.co/api/v2/pokemon/')).toThrow()
  })

  it('derives official artwork url from id', () => {
    expect(officialArtworkUrl(25)).toContain('/official-artwork/25.png')
  })

  it('prefers a provided sprite and falls back to derived artwork', () => {
    expect(resolveImageUrl(25, 'https://img/custom.png')).toBe('https://img/custom.png')
    expect(resolveImageUrl(25, null)).toContain('/official-artwork/25.png')
  })
})
