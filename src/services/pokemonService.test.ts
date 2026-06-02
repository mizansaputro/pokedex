import { describe, expect, it } from 'vitest'
import {
  filterIndexByName,
  getAllPokemonIndex,
  getIndexPage,
  getPokemonByName,
  getPokemonPage,
  getTypeIndex,
  getTypes,
} from './pokemonService'

describe('pokemonService', () => {
  describe('getPokemonPage', () => {
    it('returns enriched items with types and a next offset', async () => {
      const page = await getPokemonPage({ offset: 0, limit: 24 })
      expect(page.total).toBe(1302)
      expect(page.nextOffset).toBe(24)
      expect(page.items).toHaveLength(3)
      // Bulbasaur was enriched via the detail fetch → has its real types.
      const bulbasaur = page.items.find((p) => p.id === 1)
      expect(bulbasaur?.types).toEqual(['grass', 'poison'])
    })

    it('reports a null next offset at the end of the list', async () => {
      const page = await getPokemonPage({ offset: 1290, limit: 24 })
      expect(page.nextOffset).toBeNull()
    })
  })

  describe('type filtering', () => {
    it('builds an id-sorted index for a type', async () => {
      const index = await getTypeIndex('electric')
      expect(index.map((p) => p.id)).toEqual([25, 26, 100])
    })

    it('paginates the index client-side and enriches the slice', async () => {
      const index = await getTypeIndex('electric')
      const page = await getIndexPage(index, { offset: 0, limit: 2 })
      expect(page.total).toBe(3)
      expect(page.nextOffset).toBe(2)
      expect(page.items).toHaveLength(2)
    })

    it('returns a null next offset on the final slice', async () => {
      const index = await getTypeIndex('electric')
      const page = await getIndexPage(index, { offset: 2, limit: 2 })
      expect(page.nextOffset).toBeNull()
      expect(page.items).toHaveLength(1)
    })
  })

  describe('name search', () => {
    it('builds a full searchable index', async () => {
      const index = await getAllPokemonIndex()
      expect(index.map((p) => p.name)).toEqual(
        expect.arrayContaining(['bulbasaur', 'charmander', 'pikachu']),
      )
    })

    it('filters an index by name (case-insensitive, contains)', () => {
      const index = [
        { id: 1, name: 'bulbasaur', imageUrl: '', types: [] },
        { id: 4, name: 'charmander', imageUrl: '', types: [] },
        { id: 5, name: 'charmeleon', imageUrl: '', types: [] },
      ]
      expect(filterIndexByName(index, 'CHAR').map((p) => p.name)).toEqual([
        'charmander',
        'charmeleon',
      ])
      expect(filterIndexByName(index, '')).toHaveLength(3)
      expect(filterIndexByName(index, 'zzz')).toHaveLength(0)
    })
  })

  describe('getTypes', () => {
    it('returns only known battle types as labelled options', async () => {
      const types = await getTypes()
      const names = types.map((t) => t.name)
      expect(names).toContain('electric')
      expect(names).not.toContain('unknown')
      expect(names).not.toContain('stellar')
      expect(types.find((t) => t.name === 'fire')?.label).toBe('Fire')
    })
  })

  describe('getPokemonByName', () => {
    it('returns a fully mapped detail model', async () => {
      const detail = await getPokemonByName('pikachu')
      expect(detail.name).toBe('pikachu')
      expect(detail.stats.length).toBeGreaterThan(0)
      expect(detail.abilities.length).toBeGreaterThan(0)
    })
  })
})
