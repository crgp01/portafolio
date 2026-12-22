import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { artworks } from '../../data/artworks'
import type { Artwork } from '../../types'
import ArtworkModal from '../ArtworkModal'
import useIsMobile from '../../hooks/useIsMobile'
import styles from './Portfolio.module.css'
import Button from '../ui/Button'
import { ArrowRight, ArrowLeft } from 'lucide-react'

const VISIBLE_DESKTOP = 3
const VISIBLE_MOBILE = 1

function Portfolio() {
  const isMobile = useIsMobile()
  const VISIBLE = isMobile ? VISIBLE_MOBILE : VISIBLE_DESKTOP

  const [startIndex, setStartIndex] = useState(0)
  const [selectedArtwork, setSelectedArtwork] = useState<Artwork | null>(null)
  const navigate = useNavigate()

  const prev = () => setStartIndex(i =>
    i === 0 ? artworks.length - VISIBLE : i - 1
  )
  const next = () => setStartIndex(i =>
    i >= artworks.length - VISIBLE ? 0 : i + 1
  )

  const visibleArtworks = artworks.slice(startIndex, startIndex + VISIBLE)

  return (
    <section id="portafolio"  className={styles.section}>

      {/* Título */}
      <h2 className={styles.title}>
        Portafolio
      </h2>

      {/* Carrusel */}
      <div className={styles.carousel}>

        {/* Flecha izquierda */}
        <ArrowLeft aria-hidden="true" onClick={prev}/>

        {/* Cards */}
        <div className={styles.grid}>
          {visibleArtworks.map(artwork => (
            <div
              key={artwork.id}
              onClick={() => setSelectedArtwork(artwork)}
              className={styles.card}
              onMouseEnter={e => {
                if (!isMobile) {
                  (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-4px)'
                  ;(e.currentTarget as HTMLDivElement).style.boxShadow = '0 8px 30px rgba(44,24,16,0.1)'
                }
              }}
              onMouseLeave={e => {
                if (!isMobile) {
                  (e.currentTarget as HTMLDivElement).style.transform = 'translateY(0)'
                  ;(e.currentTarget as HTMLDivElement).style.boxShadow = 'none'
                }
              }}
            >
              {/* Image */}
              <div className={styles.imageContainer}>
                <img
                  src={artwork.imageUrl}
                  alt={artwork.alt}
                  className={styles.image}
                />
              </div>

              {/* Info */}
              <div style={{ padding: '1.25rem', textAlign: 'center' }}>
                <h3 className={styles.info}>
                  {artwork.title}
                </h3>
                <p className={styles.description}>
                  {artwork.technique}<br />
                  {artwork.dimensions && <>{artwork.dimensions}<br /></>}
                  {artwork.year}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Flecha derecha */}
        <ArrowRight aria-hidden="true"  onClick={next}/>

      </div>

      {/* Indicador de posición */}
      <div className={styles.positionContainer}>
        {artworks.map((_, i) => (
          <div
            key={i}
            style={{
              opacity: i >= startIndex && i < startIndex + VISIBLE ? 1 : 0.2,
            }}
            className={styles.artwork}
          />
        ))}
      </div>

      {/* Botón ver más */}
      <div style={{ display: 'flex', justifyContent: 'center', marginTop: '2.5rem' }}>
        <Button
          variant="secondary"
          size="lg"
          onClick={() => navigate('/portafolio')}
        >
          Ver portafolio completo
          <ArrowRight size={18} aria-hidden="true" />
        </Button>
      </div>

      {/* Modal */}
      {selectedArtwork && (
        <ArtworkModal
          artwork={selectedArtwork}
          onClose={() => setSelectedArtwork(null)}
        />
      )}

    </section>
  )
}

export default Portfolio