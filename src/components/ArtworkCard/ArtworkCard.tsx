import clsx from 'clsx'
import type { Artwork } from '../../types'
import ArtworkModal from '../ArtworkModal'
import styles from './ArtworkCard.module.css'

type Props = { artwork: Artwork; variant: 'featured' | 'gallery' }

export default function ArtworkCard({ artwork, variant }: Props) {
  const { title, alt, imageUrl, technique, dimensions, year } = artwork
  const featured = variant === 'featured'
  return (
    <ArtworkModal
      artwork={artwork}
      trigger={
        <button
          type="button"
          className={clsx(styles.card, styles[variant])}
          aria-label={`Ver obra: ${title}`}
        >
          <span className={styles.imageContainer}>
            <img
              src={imageUrl}
              alt={alt}
              loading="lazy"
              className={styles.image}
            />
          </span>
          <span className={styles.caption}>
            <span className={styles.info}>{title}</span>
            <span className={styles.description}>
              {technique}
              {featured ? (
                <>
                  <br />
                  {dimensions && (
                    <>
                      {dimensions}
                      <br />
                    </>
                  )}
                </>
              ) : (
                ' · '
              )}
              {year}
            </span>
          </span>
        </button>
      }
    />
  )
}
