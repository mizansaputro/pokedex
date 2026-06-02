/**
 * Active type filter — client/UI state only. The server data itself is owned
 * by React Query, and the search term lives in the URL (`?search=`), so this
 * store only holds the user's current type selection.
 */
import { create } from 'zustand'
import type { PokemonTypeName } from '@/types/domain'

interface FilterState {
  type: PokemonTypeName | null
  setType: (type: PokemonTypeName | null) => void
}

export const useFilterStore = create<FilterState>((set) => ({
  type: null,
  setType: (type) => set({ type }),
}))
