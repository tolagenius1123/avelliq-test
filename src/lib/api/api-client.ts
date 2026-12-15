import axios, { type AxiosError } from "axios"

declare module "axios" {
  interface AxiosRequestConfig {
    /** Public endpoints (sign in, sign up, password reset) answer 401 for bad input, not an expired session. */
    skipAuthRefresh?: boolean
    isRetryAfterRefresh?: boolean
  }
}

const API_URL = process.env.NEXT_PUBLIC_API_URL
const REQUEST_TIMEOUT_MS = 30_000
const REFRESH_PATH = "/v1/auth/refresh"
const NETWORK_ERROR_MESSAGE = "We couldn't reach Avelliq. Check your connection and try again."

if (!API_URL) throw new Error("NEXT_PUBLIC_API_URL is not set")

export class ApiError extends Error {
  constructor(
    readonly status: number,
    message: string,
    readonly requestId?: string
  ) {
    super(message)
    this.name = "ApiError"
  }
}

interface ErrorResponseBody {
  message?: string | string[]
  requestId?: string
}

export const apiClient = axios.create({
  baseURL: API_URL,
  withCredentials: true,
  timeout: REQUEST_TIMEOUT_MS,
})

/** Streams server events with the session cookies. It does not refresh an expired session like `apiClient` does. */
export const createEventSource = (path: string) =>
  new EventSource(`${API_URL}${path}`, { withCredentials: true })

let pendingRefresh: Promise<void> | null = null

// Concurrent 401s share one refresh: the API rotates refresh tokens, so parallel refreshes would fail.
function refreshSession(): Promise<void> {
  pendingRefresh ??= apiClient
    .post(REFRESH_PATH, undefined, { skipAuthRefresh: true })
    .then(() => undefined)
    .finally(() => {
      pendingRefresh = null
    })
  return pendingRefresh
}

apiClient.interceptors.response.use(undefined, async (error: unknown) => {
  if (!axios.isAxiosError<ErrorResponseBody>(error)) throw error

  const { config } = error
  const canRefresh =
    error.response?.status === 401 &&
    config &&
    !config.skipAuthRefresh &&
    !config.isRetryAfterRefresh
  if (!canRefresh) throw toApiError(error)

  try {
    await refreshSession()
  } catch (refreshError) {
    // Only a rejected refresh ends the session; a network or server failure surfaces as itself so it can be retried.
    if (isUnauthorizedError(refreshError)) throw toApiError(error)
    throw refreshError
  }
  return apiClient({ ...config, isRetryAfterRefresh: true })
})

function toApiError(error: AxiosError<ErrorResponseBody>): ApiError {
  if (!error.response) {
    console.error(NETWORK_ERROR_MESSAGE, error.message)
    return new ApiError(0, NETWORK_ERROR_MESSAGE)
  }

  const { status, statusText, data } = error.response
  const message = Array.isArray(data?.message) ? data.message[0] : data?.message
  return new ApiError(status, message ?? statusText, data?.requestId)
}

export function isUnauthorizedError(error: unknown): boolean {
  return error instanceof ApiError && error.status === 401
}

/** Server messages for client errors are written for users; anything else gets the fallback. */
export function getApiErrorMessage(error: unknown, fallback: string): string {
  if (!(error instanceof ApiError)) return fallback
  const isUserFacing =
    error.status === 0 || (error.status >= 400 && error.status < 500) || error.status === 503
  return isUserFacing ? error.message : fallback
}
