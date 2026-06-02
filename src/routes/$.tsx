import { createFileRoute, redirect } from '@tanstack/react-router'

/** Catch-all → send unknown paths home. */
export const Route = createFileRoute('/$')({
  beforeLoad: () => {
    throw redirect({ to: '/' })
  },
})
