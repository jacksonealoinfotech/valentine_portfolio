import { isRouteErrorResponse, Link, useRouteError } from 'react-router'
import { ROUTES } from '@/constants/routes'
import styles from './RouteError.module.css'

/** Router `errorElement`: handles 404s and uncaught render/loader errors. */
export function RouteError() {
  const error = useRouteError()
  const isNotFound = isRouteErrorResponse(error) && error.status === 404

  return (
    <section className={styles.root}>
      <p className={styles.code}>{isNotFound ? '404' : 'Error'}</p>
      <h1 className={styles.title}>
        {isNotFound ? 'This page doesn’t exist.' : 'Something went wrong.'}
      </h1>
      <Link className={styles.link} to={ROUTES.home}>
        Back to home
      </Link>
    </section>
  )
}
