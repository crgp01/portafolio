import { artworks } from '../../data/artworks'
import ArtworkCard from '../ArtworkCard'
import SectionHeading from '../ui/SectionHeading'
import styles from './Gallery.module.css'

export default function Gallery() {
  return (
    <section className={styles.section}>
      <SectionHeading as="h1">Portafolio</SectionHeading>
      <p className={styles.count}>{artworks.length} obras</p>
      <div className={styles.grid}>
        {artworks.map((artwork) => (
          <ArtworkCard key={artwork.id} artwork={artwork} variant="gallery" />
        ))}
      </div>
    </section>
  )
}
