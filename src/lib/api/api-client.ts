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

let pendingRefresh: Promise<boolean> | null = null

// Concurrent 401s share one refresh: the API rotates refresh tokens, so parallel refreshes would fail.
function refreshSession(): Promise<boolean> {
  pendingRefresh ??= apiClient
    .post(REFRESH_PATH, undefined, { skipAuthRefresh: true })
    .then(
      () => true,
      () => false
    )
    .finally(() => {
      pendingRefresh = null
    })
  return pendingRefresh
}

apiClient.interceptors.response.use(undefined, async (error: unknown) => {
  if (!axios.isAxiosError<ErrorResponseBody>(error)) throw error

  const { config } = error
  const canRefresh =
    error.response?.status === 401 && config && !config.skipAuthRefresh && !config.isRetryAfterRefresh

  if (canRefresh && (await refreshSession())) {
    return apiClient({ ...config, isRetryAfterRefresh: true })
  }
  throw toApiError(error)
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
