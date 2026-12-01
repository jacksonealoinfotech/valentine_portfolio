import type { LoaderFunctionArgs } from 'react-router'
import { getCollection } from '../data/collections'

/** Resolves a gallery collection; unknown slugs become a 404 handled by RouteError. */
export function collectionLoader({ params }: LoaderFunctionArgs) {
  const collection = getCollection(params.collection ?? '')
  if (!collection) throw new Response('Collection not found', { status: 404 })
  return collection
}
