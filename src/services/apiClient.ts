/**
 * The single configured API client. This is the ONLY module that knows about
 * HTTP, the base URL, and timeouts. Everything above it deals in typed data.
 * Errors are normalized to a typed `ApiError` so hooks can surface them.
 */

const BASE_URL = 'https://pokeapi.co/api/v2'
const DEFAULT_TIMEOUT_MS = 10_000

export class ApiError extends Error {
  readonly status: number | null
  readonly url: string

  constructor(message: string, status: number | null, url: string) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.url = url
  }
}

interface RequestOptions {
  signal?: AbortSignal
  timeoutMs?: number
}

/**
 * Performs a typed GET request against PokeAPI.
 * @param path Absolute PokeAPI path or full URL (PokeAPI returns full `next` URLs).
 */
export async function apiGet<T>(
  path: string,
  { signal, timeoutMs = DEFAULT_TIMEOUT_MS }: RequestOptions = {},
): Promise<T> {
  const url = path.startsWith('http') ? path : `${BASE_URL}${path}`

  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), timeoutMs)
  // Honor a caller-provided abort signal (e.g. React Query cancellation).
  if (signal) {
    signal.addEventListener('abort', () => controller.abort(), { once: true })
  }

  try {
    const response = await fetch(url, {
      signal: controller.signal,
      headers: { Accept: 'application/json' },
    })

    if (!response.ok) {
      throw new ApiError(
        `Request failed with status ${response.status}`,
        response.status,
        url,
      )
    }

    return (await response.json()) as T
  } catch (error) {
    if (error instanceof ApiError) throw error
    if (error instanceof DOMException && error.name === 'AbortError') {
      throw new ApiError('Request was aborted or timed out', null, url)
    }
    throw new ApiError(
      error instanceof Error ? error.message : 'Network request failed',
      null,
      url,
    )
  } finally {
    clearTimeout(timeout)
  }
}
