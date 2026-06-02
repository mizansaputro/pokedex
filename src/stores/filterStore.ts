/**
 * Active list filter — client/UI state only. The server data itself is owned
 * by React Query; this store just holds the user's current selection.
 */
import { create } from 'zustand'
import type { PokemonTypeName } from '@/types/domain'

interface FilterState {
  type: PokemonTypeName | null
  search: string
  setType: (type: PokemonTypeName | null) => void
  setSearch: (search: string) => void
}

export const useFilterStore = create<FilterState>((set) => ({
  type: null,
  search: '',
  setType: (type) => set({ type }),
  setSearch: (search) => set({ search }),
}))
