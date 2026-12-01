import type { ComponentType } from 'react'
import type { RouteObject } from 'react-router'
import { RouteError } from '@/components/common'
import { ROUTES } from '@/constants/routes'
import { RootLayout } from '../layouts/RootLayout'
import type { RouteHandle } from './types'

/** Lazy-load a page module's default export as the route component. */
const page = (load: () => Promise<{ default: ComponentType }>) => async () => ({
  Component: (await load()).default,
})

const notFound = () => {
  throw new Response('Not Found', { status: 404 })
}

/**
 * Route table. Each feature's pages are lazy-loaded so they ship as their own chunk.
 * New feature → add one entry here pointing at `features/<name>/pages/<Page>`.
 */
export const routes: RouteObject[] = [
  {
    element: <RootLayout />,
    errorElement: <RouteError />, // last resort if the layout itself fails
    children: [
      {
        // Pathless route: page errors render inside the layout (header/footer stay).
        errorElement: <RouteError />,
        children: [
          { index: true, lazy: page(() => import('@/features/home/pages/HomePage')) },
          { path: ROUTES.projects, lazy: page(() => import('@/features/projects/pages/ProjectsPage')) },
          {
            path: ROUTES.projectDetail,
            lazy: async () => {
              const [{ default: Component }, { projectDetailLoader }] = await Promise.all([
                import('@/features/projects/pages/ProjectDetailPage'),
                import('@/features/projects/pages/projectDetailLoader'),
              ])
              return { Component, loader: projectDetailLoader }
            },
          },
          { path: ROUTES.about, lazy: page(() => import('@/features/about/pages/AboutPage')) },
          { path: ROUTES.contact, lazy: page(() => import('@/features/contact/pages/ContactPage')) },
          {
            path: ROUTES.gallery,
            handle: { background: 'squares' } satisfies RouteHandle,
            lazy: page(() => import('@/features/gallery/pages/GalleryPage')),
          },
          {
            path: ROUTES.galleryCollection,
            handle: { background: 'squares' } satisfies RouteHandle,
            lazy: async () => {
              const [{ default: Component }, { collectionLoader }] = await Promise.all([
                import('@/features/gallery/pages/GalleryCollectionPage'),
                import('@/features/gallery/pages/collectionLoader'),
              ])
              return { Component, loader: collectionLoader }
            },
          },
          {
            path: ROUTES.testimonials,
            lazy: page(() => import('@/features/testimonials/pages/TestimonialsPage')),
          },
          { path: '*', loader: notFound },
        ],
      },
    ],
  },
]
