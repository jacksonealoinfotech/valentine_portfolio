import { Images } from 'lucide-react'
import { Container } from '@/components/ui'
import { Coverflow } from '../components/Coverflow'
import { GalleryHero } from '../components/GalleryHero'
import { SectionHeading } from '../components/SectionHeading'
import { ShowcasePanel } from '../components/ShowcasePanel'
import { getCollection } from '../data/collections'
import { GALLERY } from '../data/gallery'
import styles from './GalleryPage.module.css'

/** Each showcase entry paired with the artwork of the collection it opens. */
const ENTRIES = GALLERY.showcase.map((item) => ({
  item,
  works: getCollection(item.id)?.items.map((work) => work.media) ?? [],
}))

const STATS = {
  collections: ENTRIES.length,
  works: ENTRIES.reduce((total, entry) => total + entry.works.length, 0),
}

export default function GalleryPage() {
  return (
    <div className={styles.page}>
      <Container size="content">
        <GalleryHero content={GALLERY} stats={STATS} />
      </Container>

      {GALLERY.carousel.length > 0 && (
        <Coverflow items={GALLERY.carousel} label="Featured graphics" startIndex={GALLERY.carouselStart} />
      )}

      <Container size="content" as="section" className={styles.showcase}>
        <SectionHeading
          id="collections-title"
          eyebrow="Collections"
          title="Browse by series"
          aside="Each series opens into its full set of work — the thinking behind the layouts, type and imagery."
        />

        {ENTRIES.length === 0 ? (
          <div className={styles.empty}>
            <span className={styles.emptyIcon} aria-hidden="true">
              <Images size={22} strokeWidth={1.5} />
            </span>
            <p className={styles.emptyTitle}>New collections are on their way</p>
            <p className={styles.emptyText}>Check back soon for fresh posters, brand work and experiments.</p>
          </div>
        ) : (
          <ol className={styles.list} aria-labelledby="collections-title">
            {ENTRIES.map(({ item, works }, index) => (
              <ShowcasePanel key={item.id} item={item} index={index} works={works} />
            ))}
          </ol>
        )}
      </Container>
    </div>
  )
}
