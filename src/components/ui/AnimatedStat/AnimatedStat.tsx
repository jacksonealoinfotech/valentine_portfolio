import { useCountUp } from '@/hooks/useCountUp'

export interface AnimatedStatProps {
  /** e.g. "+43%", "4+", "100%" — the number counts up, prefix/suffix stay. */
  value: string
  active: boolean
  durationMs?: number
  className?: string
}

const PATTERN = /^(\D*)(\d+)(.*)$/

export function AnimatedStat({ value, active, durationMs = 1400, className }: AnimatedStatProps) {
  const match = PATTERN.exec(value)
  const target = match ? Number(match[2]) : 0
  const current = useCountUp(target, active, durationMs)

  if (!match) return <span className={className}>{value}</span>
  return (
    <span className={className} aria-label={value}>
      <span aria-hidden="true">
        {match[1]}
        {current}
        {match[3]}
      </span>
    </span>
  )
}
