import ResponsiveImage from '../ui/ResponsiveImage'
import { useEffect, useState, type ReactElement } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import type { Artwork } from '../../types'
import Dialog from '../ui/Dialog'
import IconButton from '../ui/IconButton'
import styles from './ArtworkModal.module.css'

function ArtworkViewer({ artwork }: { artwork: Artwork }) {
  const { images, alt } = artwork
  const [index, setIndex] = useState(0)
  const last = images.length - 1

  useEffect(() => {
    function navigate(event: KeyboardEvent) {
      if (event.altKey || event.metaKey || event.ctrlKey) return
      if (event.key === 'ArrowLeft') setIndex((i) => Math.max(0, i - 1))
      if (event.key === 'ArrowRight') setIndex((i) => Math.min(last, i + 1))
    }
    window.addEventListener('keydown', navigate)
    return () => window.removeEventListener('keydown', navigate)
  }, [last])

  return (
    <div className={styles.viewer}>
      <div className={styles.stage}>
        <ResponsiveImage
          loading="eager"
          fetchPriority="high"
          sizes="(max-width: 768px) 98vw, min(75vw, 1100px)"
          className={styles.image}
          src={images[index] ?? artwork.imageUrl}
          alt={alt}
        />
        {index > 0 && (
          <IconButton
            className={styles.previous}
            aria-label="Imagen anterior"
            onClick={() => setIndex(index - 1)}
          >
            <ChevronLeft />
          </IconButton>
        )}
        {index < last && (
          <IconButton
            className={styles.next}
            aria-label="Imagen siguiente"
            onClick={() => setIndex(index + 1)}
          >
            <ChevronRight />
          </IconButton>
        )}
      </div>
      {last > 0 && (
        <>
          <p aria-live="polite">
            {index + 1} / {images.length}
          </p>
          <div className={styles.thumbnails}>
            {images.map((src, i) => (
              <button
                key={src}
                type="button"
                aria-label={`Ver imagen ${i + 1}`}
                aria-pressed={i === index}
                onClick={() => setIndex(i)}
              >
                <ResponsiveImage src={src} alt="" sizes="(max-width: 768px) 56px, 80px" />
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  )
}

export default function ArtworkModal({
  artwork,
  trigger,
}: {
  artwork: Artwork
  trigger: ReactElement
}) {
  const { title, technique, dimensions, year, process } = artwork
  return (
    <Dialog trigger={trigger} title={title}>
      <div className={styles.layout}>
        <ArtworkViewer artwork={artwork} />
        <div className={styles.details}>
          <Dialog.Title className={styles.title}>{title}</Dialog.Title>
          <Dialog.Description className={styles.metadata}>
            <span>{technique}</span>
            {dimensions && <span>{dimensions}</span>}
            <span>{year}</span>
          </Dialog.Description>
          <h3>Proceso</h3>
          <p>{process}</p>
        </div>
      </div>
    </Dialog>
  )
}
