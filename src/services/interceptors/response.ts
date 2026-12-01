import type { AxiosResponse } from 'axios'
import { env } from '@/config/env'
import { toApiError } from '@/services/api/apiError'

export function onResponse<T>(response: AxiosResponse<T>): AxiosResponse<T> {
  return response
}

/** Converts every failure into an `ApiError` so callers handle one error type. */
export function onResponseError(error: unknown): Promise<never> {
  const apiError = toApiError(error)
  if (env.isDev && apiError.code !== 'CANCELLED') {
    console.error(`[api] ${apiError.code}: ${apiError.message}`, apiError.details)
  }
  // Global reactions (e.g. 401 → clear session & redirect) belong here.
  return Promise.reject(apiError)
}
