import { describe, expect, it } from 'vitest'
import {
  mapListResource,
  mapPokemonDetail,
  mapPokemonSummary,
} from './mappers'
import { makePokemonDTO } from '@/tests/fixtures/pokemon'

describe('mappers', () => {
  describe('mapListResource', () => {
    it('extracts id and derives image from a bare resource', () => {
      const result = mapListResource({
        name: 'pikachu',
        url: 'https://pokeapi.co/api/v2/pokemon/25/',
      })
      expect(result.id).toBe(25)
      expect(result.name).toBe('pikachu')
      expect(result.imageUrl).toContain('/official-artwork/25.png')
      expect(result.types).toEqual([])
    })
  })

  describe('mapPokemonSummary', () => {
    it('prefers official artwork and orders types by slot', () => {
      const dto = makePokemonDTO({
        types: [
          { slot: 2, type: { name: 'poison', url: '' } },
          { slot: 1, type: { name: 'grass', url: '' } },
        ],
      })
      const result = mapPokemonSummary(dto)
      expect(result.imageUrl).toBe('https://img/pikachu-artwork.png')
      expect(result.types).toEqual(['grass', 'poison'])
    })

    it('drops unknown (non-battle) types', () => {
      const dto = makePokemonDTO({
        types: [
          { slot: 1, type: { name: 'electric', url: '' } },
          { slot: 2, type: { name: 'mystery', url: '' } },
        ],
      })
      expect(mapPokemonSummary(dto).types).toEqual(['electric'])
    })

    it('falls back to derived artwork when sprites are missing', () => {
      const dto = makePokemonDTO({
        sprites: { front_default: null },
      })
      expect(mapPokemonSummary(dto).imageUrl).toContain('/official-artwork/25.png')
    })
  })

  describe('mapPokemonDetail', () => {
    it('maps stats, abilities and hidden flags', () => {
      const result = mapPokemonDetail(makePokemonDTO())
      expect(result.baseExperience).toBe(112)
      expect(result.stats).toContainEqual({ name: 'hp', label: 'HP', value: 35 })
      expect(result.abilities).toContainEqual({ name: 'Static', isHidden: false })
      expect(result.abilities).toContainEqual({ name: 'Lightning Rod', isHidden: true })
    })
  })
})
