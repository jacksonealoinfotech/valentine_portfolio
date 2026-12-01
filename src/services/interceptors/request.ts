import type { InternalAxiosRequestConfig } from 'axios'

/**
 * Runs before every request. Attach cross-cutting headers here
 * (auth token, locale, request id). Keep it free of UI concerns.
 */
export function onRequest(config: InternalAxiosRequestConfig): InternalAxiosRequestConfig {
  config.headers.set('Accept', 'application/json')
  // Example: when auth exists, read the token from a token store (not from React state):
  // const token = tokenStore.get()
  // if (token) config.headers.set('Authorization', `Bearer ${token}`)
  return config
}
