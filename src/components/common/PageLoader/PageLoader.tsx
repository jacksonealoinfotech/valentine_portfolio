import styles from './PageLoader.module.css'

/** Suspense fallback for lazily loaded routes. */
export function PageLoader() {
  return (
    <output className={styles.root}>
      <span className={styles.dot} />
      <span className="visually-hidden">Loading…</span>
    </output>
  )
}
