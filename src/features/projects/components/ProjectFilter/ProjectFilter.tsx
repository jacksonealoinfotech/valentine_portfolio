import { cn } from '@/utils/cn'
import styles from './ProjectFilter.module.css'

export interface ProjectFilterOption<T extends string> {
  value: T
  label: string
  count: number
}

export interface ProjectFilterProps<T extends string> {
  options: ReadonlyArray<ProjectFilterOption<T>>
  value: T
  onChange: (value: T) => void
  label: string
  className?: string
}

/** Segmented pill control of toggle buttons with counts. */
export function ProjectFilter<T extends string>({ options, value, onChange, label, className }: ProjectFilterProps<T>) {
  return (
    <fieldset className={cn(styles.group, className)}>
      <legend className="visually-hidden">{label}</legend>
      {options.map((option) => {
        const active = option.value === value
        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={active}
            className={cn(styles.option, active && styles.active)}
            onClick={() => onChange(option.value)}
          >
            {option.label}
            <span className={styles.count} aria-hidden="true">
              {String(option.count).padStart(2, '0')}
            </span>
            <span className="visually-hidden">({option.count})</span>
          </button>
        )
      })}
    </fieldset>
  )
}
