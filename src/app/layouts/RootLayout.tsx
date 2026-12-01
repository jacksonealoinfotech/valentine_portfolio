import { Suspense, useEffect } from 'react'
import { Outlet, ScrollRestoration, useLocation, useMatches, useNavigate } from 'react-router'
import { PageLoader } from '@/components/common'
import { SiteFooter, SiteHeader } from '@/components/layouts'
import { GridBackground } from '@/components/ui'
import { APP_CONFIG } from '@/config/app'
import { ROUTES } from '@/constants/routes'
import { useIntro } from '@/contexts'
import type { RouteHandle } from '../router/types'
import styles from './RootLayout.module.css'

/** Site shell for every route: header, column-line canvas, page outlet, footer. */
export function RootLayout() {
  const { pathname } = useLocation()
  const matches = useMatches()
  const navigate = useNavigate()
  const { isIntroComplete } = useIntro()

  // Flow: splash → home → other screens. While the splash is still playing, any other
  // route the page was opened on is swapped for home (it loads underneath the splash).
  useEffect(() => {
    if (APP_CONFIG.landOnHomeAfterSplash && !isIntroComplete && pathname !== ROUTES.home) {
      navigate(ROUTES.home, { replace: true })
    }
  }, [isIntroComplete, pathname, navigate])
  const background =
    matches.map((match) => (match.handle as RouteHandle | undefined)?.background).findLast(Boolean) ?? 'columns'

  return (
    <div className={styles.shell}>
      <a href="#main" className={styles.skipLink}>
        Skip to content
      </a>
      <div className={styles.canvas}>
        {background === 'squares' ? (
          <GridBackground variant="squares" cellSize={107} />
        ) : (
          <GridBackground variant="columns" cellSize={138} />
        )}
        <SiteHeader />
        <main id="main" className={styles.main}>
          {/* Keyed by path so every navigation replays the page-enter transition. */}
          <div key={pathname} className={styles.page}>
            <Suspense fallback={<PageLoader />}>
              <Outlet />
            </Suspense>
          </div>
        </main>
      </div>
      <SiteFooter />
      <ScrollRestoration />
    </div>
  )
}
