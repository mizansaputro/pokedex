import { createFileRoute } from '@tanstack/react-router'
import { DetailPage } from '@/pages/DetailPage'

export const Route = createFileRoute('/pokemon/$name')({
  component: DetailPage,
})
