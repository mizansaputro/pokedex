import { createFileRoute } from '@tanstack/react-router'
import { ListPage } from '@/pages/ListPage'

interface ListSearch {
  search?: string
}

export const Route = createFileRoute('/')({
  component: ListPage,
  // Typed, validated search params — the source of truth for `?search=`.
  validateSearch: (search: Record<string, unknown>): ListSearch => {
    const value = search.search
    return typeof value === 'string' && value.trim() ? { search: value } : {}
  },
})
