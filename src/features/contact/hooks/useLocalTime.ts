import { useEffect, useMemo, useState } from 'react'

/** Live clock for an IANA time zone, ticking on each minute boundary. */
export function useLocalTime(timeZone: string) {
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    let interval: number | undefined
    const align = window.setTimeout(() => {
      setNow(new Date())
      interval = window.setInterval(() => setNow(new Date()), 60_000)
    }, 60_000 - (Date.now() % 60_000))
    return () => {
      window.clearTimeout(align)
      window.clearInterval(interval)
    }
  }, [])

  const formatter = useMemo(
    () => new Intl.DateTimeFormat('en-GB', { timeZone, hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }),
    [timeZone],
  )

  const parts = formatter.formatToParts(now)
  const hour = Number(parts.find((p) => p.type === 'hour')?.value ?? 0)
  const minute = parts.find((p) => p.type === 'minute')?.value ?? '00'

  return {
    time: `${String(hour).padStart(2, '0')}:${minute}`,
    isDaytime: hour >= 7 && hour < 19,
    /** Rough working-hours window, used for the status line. */
    isWorkingHours: hour >= 9 && hour < 19,
  }
}
