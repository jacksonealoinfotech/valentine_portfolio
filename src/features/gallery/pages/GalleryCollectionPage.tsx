import { useLoaderData } from 'react-router'
import { NextCard } from '@/components/common'
import { Container, ScrollProgress } from '@/components/ui'
import { galleryCollectionPath } from '@/constants/routes'
import { GalleryView } from '@/features/projects'
import { useReveal } from '@/hooks/useReveal'
import { cn } from '@/utils/cn'
import { CollectionGrid } from '../components/CollectionGrid'
import { CollectionHeader } from '../components/CollectionHeader'
import { CollectionNav } from '../components/CollectionNav'
import { getCollection } from '../data/collections'
import { GALLERY } from '../data/gallery'
import type { collectionLoader } from './collectionLoader'
import styles from './GalleryPage.module.css'

export default function GalleryCollectionPage() {
  const collection = useLoaderData<typeof collectionLoader>()
  const { ref, revealed } = useReveal<HTMLDivElement>(0.3)

  // Collections follow the order of the panels on the gallery screen, wrapping round.
  const order = GALLERY.showcase
  const position = order.findIndex((item) => item.id === collection.slug)
  const next = position === -1 ? undefined : order[(position + 1) % order.length]
  const nextCount = next ? getCollection(next.id)?.items.length : undefined

  return (
    <div className={styles.page}>
      <ScrollProgress />
      <Container size="content">
        <CollectionHeader collection={collection} tagline={GALLERY.tagline} />
        <CollectionNav items={order} active={collection.slug} />
        <CollectionGrid
          key={collection.slug}
          items={collection.items}
          label="Artwork"
          parallax={collection.parallax}
          numbered={collection.numbered}
          layout={collection.layout}
        />

        {collection.carousel && <GalleryView key={`${collection.slug}-carousel`} section={collection.carousel} />}

        {next && (
          <div ref={ref} className={cn(styles.next, revealed && 'is-revealed')}>
            <div data-reveal="up">
              <NextCard
                to={galleryCollectionPath(next.id)}
                eyebrow="Next collection"
                title={next.title}
                meta={nextCount ? `${nextCount} pieces` : undefined}
                actionLabel="Open collection"
              />
            </div>
          </div>
        )}
      </Container>
    </div>
  )
}
