import { isAxiosError } from 'axios'

/** Normalised error shape every service call rejects with. UI code only ever sees this. */
export class ApiError extends Error {
  readonly status: number | null
  readonly code: string
  readonly details?: unknown

  constructor(message: string, options: { status?: number | null; code?: string; details?: unknown } = {}) {
    super(message)
    this.name = 'ApiError'
    this.status = options.status ?? null
    this.code = options.code ?? 'UNKNOWN'
    this.details = options.details
  }

  get isNetworkError() {
    return this.code === 'NETWORK_ERROR'
  }
}

function messageFromBody(data: unknown): string | undefined {
  if (data && typeof data === 'object' && 'message' in data && typeof data.message === 'string') {
    return data.message
  }
  return undefined
}

export function toApiError(error: unknown): ApiError {
  if (error instanceof ApiError) return error

  if (isAxiosError(error)) {
    if (error.code === 'ERR_CANCELED') {
      return new ApiError('Request was cancelled.', { code: 'CANCELLED' })
    }
    if (!error.response) {
      return new ApiError('Network error — please check your connection.', { code: 'NETWORK_ERROR' })
    }
    const { status, data } = error.response
    return new ApiError(messageFromBody(data) ?? `Request failed with status ${status}.`, {
      status,
      code: `HTTP_${status}`,
      details: data,
    })
  }

  return new ApiError(error instanceof Error ? error.message : 'Unexpected error.')
}
