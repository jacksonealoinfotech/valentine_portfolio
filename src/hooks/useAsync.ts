import { useCallback, useEffect, useRef, useState } from 'react'
import { toApiError, type ApiError } from '@/services/api'

export type AsyncState<T> =
  | { status: 'idle'; data: undefined; error: undefined }
  | { status: 'loading'; data: T | undefined; error: undefined }
  | { status: 'success'; data: T; error: undefined }
  | { status: 'error'; data: T | undefined; error: ApiError }

type AsyncFn<T> = (signal: AbortSignal) => Promise<T>

/**
 * Runs an async service call and tracks idle / loading / success / error.
 * `immediate: true` (default) runs on mount — for page data.
 * `immediate: false` waits for `run()` — for user actions like form submits.
 */
export function useAsync<T>(fn: AsyncFn<T>, { immediate = true } = {}) {
  const [state, setState] = useState<AsyncState<T>>(() =>
    immediate
      ? { status: 'loading', data: undefined, error: undefined }
      : { status: 'idle', data: undefined, error: undefined },
  )
  const fnRef = useRef(fn)
  const controllerRef = useRef<AbortController | null>(null)

  useEffect(() => {
    fnRef.current = fn
  })

  const execute = useCallback(async (controller: AbortController) => {
    try {
      const data = await fnRef.current(controller.signal)
      if (!controller.signal.aborted) setState({ status: 'success', data, error: undefined })
      return data
    } catch (err) {
      const error = toApiError(err)
      if (!controller.signal.aborted) setState((prev) => ({ status: 'error', data: prev.data, error }))
      return undefined
    }
  }, [])

  /** Manually (re)run — aborts any in-flight call first. */
  const run = useCallback(() => {
    controllerRef.current?.abort()
    const controller = new AbortController()
    controllerRef.current = controller
    setState((prev) => ({ status: 'loading', data: prev.data, error: undefined }))
    return execute(controller)
  }, [execute])

  useEffect(() => {
    if (!immediate) return
    const controller = new AbortController()
    controllerRef.current = controller
    void execute(controller)
    return () => controller.abort()
  }, [immediate, execute])

  useEffect(() => () => controllerRef.current?.abort(), [])

  return { ...state, run, isLoading: state.status === 'loading' }
}
