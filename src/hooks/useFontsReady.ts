import { useEffect, useState } from 'react'

/**
 * Resolves `true` once the given font faces are loaded (or after `timeoutMs`,
 * so a slow/blocked font CDN never traps the user on a loading screen).
 */
export function useFontsReady(fonts: readonly string[], timeoutMs = 3000): boolean {
  const [ready, setReady] = useState(() => typeof document === 'undefined' || !('fonts' in document))
  const key = fonts.join('|')

  useEffect(() => {
    if (ready) return
    let cancelled = false
    const done = () => {
      if (!cancelled) setReady(true)
    }
    const timer = window.setTimeout(done, timeoutMs)
    Promise.all(key.split('|').map((font) => document.fonts.load(font)))
      .then(() => document.fonts.ready)
      .then(done, done)

    return () => {
      cancelled = true
      window.clearTimeout(timer)
    }
  }, [key, ready, timeoutMs])

  return ready
}
