import { QueryClient } from "@tanstack/react-query"

import { ApiError } from "./api-client"

const MAX_QUERY_RETRIES = 2

// Client errors (401, 404, validation) will not fix themselves, so only server and network failures are retried.
function shouldRetry(failureCount: number, error: unknown) {
  if (error instanceof ApiError && error.status >= 400 && error.status < 500) return false
  return failureCount < MAX_QUERY_RETRIES
}

export function createQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: { staleTime: 60_000, retry: shouldRetry },
      mutations: { retry: false },
    },
  })
}
