import type { ReactNode } from 'react'

/**
 * Shared empty / error state presentations. Reused across every async view so
 * states look identical app-wide (CLAUDE.md consistency rule). Calm, friendly,
 * non-technical copy with a clear action.
 */

interface StateProps {
  title: string
  description?: string
  icon?: ReactNode
  action?: ReactNode
}

function StateShell({ title, description, icon, action }: StateProps) {
  return (
    <div
      role="status"
      className="flex min-h-[40vh] flex-col items-center justify-center gap-3 px-6 text-center"
    >
      {icon ? <div className="text-fg-subtle">{icon}</div> : null}
      <p className="text-lg font-semibold text-fg">{title}</p>
      {description ? (
        <p className="max-w-sm text-sm text-fg-muted">{description}</p>
      ) : null}
      {action ? <div className="mt-2">{action}</div> : null}
    </div>
  )
}

export function EmptyState({
  title = 'No Pokémon found',
  description = 'Try another type filter or clear your search.',
  action,
}: Partial<StateProps>) {
  return (
    <StateShell
      title={title}
      description={description}
      action={action}
      icon={<SearchIcon />}
    />
  )
}

export function ErrorState({
  title = "Couldn't load Pokémon",
  description = 'Something went wrong reaching the Pokédex. Please try again.',
  onRetry,
}: Partial<StateProps> & { onRetry?: () => void }) {
  return (
    <StateShell
      title={title}
      description={description}
      icon={<AlertIcon />}
      action={
        onRetry ? (
          <button
            type="button"
            onClick={onRetry}
            className="rounded-md border border-border bg-surface px-4 py-2 text-sm font-medium text-fg transition-colors hover:bg-surface-2"
          >
            Retry
          </button>
        ) : null
      }
    />
  )
}

function SearchIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <circle cx="11" cy="11" r="7" />
      <path d="m21 21-4.3-4.3" />
    </svg>
  )
}

function AlertIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 9v4m0 4h.01M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z" />
    </svg>
  )
}
