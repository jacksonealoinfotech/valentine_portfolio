import axios from 'axios'
import { env } from '@/config/env'
import { onRequest, onResponse, onResponseError } from '@/services/interceptors'

/** The one Axios instance for the app. Feature services import `http`, never `axios` directly. */
export const apiClient = axios.create({
  baseURL: env.apiBaseUrl,
  timeout: env.apiTimeoutMs,
  headers: { 'Content-Type': 'application/json' },
})

apiClient.interceptors.request.use(onRequest)
apiClient.interceptors.response.use(onResponse, onResponseError)

/** Thin typed helpers that unwrap `response.data`. */
export const http = {
  get: <T>(url: string, config?: Parameters<typeof apiClient.get>[1]) =>
    apiClient.get<T>(url, config).then((res) => res.data),
  post: <T, B = unknown>(url: string, body?: B, config?: Parameters<typeof apiClient.post>[2]) =>
    apiClient.post<T>(url, body, config).then((res) => res.data),
  put: <T, B = unknown>(url: string, body?: B, config?: Parameters<typeof apiClient.put>[2]) =>
    apiClient.put<T>(url, body, config).then((res) => res.data),
  patch: <T, B = unknown>(url: string, body?: B, config?: Parameters<typeof apiClient.patch>[2]) =>
    apiClient.patch<T>(url, body, config).then((res) => res.data),
  delete: <T>(url: string, config?: Parameters<typeof apiClient.delete>[1]) =>
    apiClient.delete<T>(url, config).then((res) => res.data),
}
