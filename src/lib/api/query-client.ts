import { MutationCache, QueryClient } from "@tanstack/react-query"

import { ApiError } from "./api-client"

const MAX_QUERY_RETRIES = 2

// Client errors (401, 404, validation) will not fix themselves, so only server and network failures are retried.
function shouldRetry(failureCount: number, error: unknown) {
  if (error instanceof ApiError && error.status >= 400 && error.status < 500) return false
  return failureCount < MAX_QUERY_RETRIES
}

declare module "@tanstack/react-query" {
  interface Register {
    queryMeta: {
      /** Refetch after any successful mutation, for data the API derives from user actions (notifications). */
      refreshAfterMutations?: boolean
    }
  }
}

export function createQueryClient() {
  const queryClient: QueryClient = new QueryClient({
    defaultOptions: {
      queries: { staleTime: 60_000, retry: shouldRetry },
      mutations: { retry: false },
    },
    mutationCache: new MutationCache({
      onSuccess: () =>
        queryClient.invalidateQueries({
          predicate: (query) => query.meta?.refreshAfterMutations === true,
        }),
    }),
  })
  return queryClient
}
