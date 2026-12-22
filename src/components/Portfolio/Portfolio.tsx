import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { artworks } from '../../data/artworks'
import ArtworkCard from '../ArtworkCard'
import SectionHeading from '../ui/SectionHeading'
import IconButton from '../ui/IconButton'
import useIsMobile from '../../hooks/useIsMobile'
import styles from './Portfolio.module.css'
import Button from '../ui/Button'
import { ArrowRight, ArrowLeft } from 'lucide-react'

const VISIBLE_DESKTOP = 3
const VISIBLE_MOBILE = 1

function Portfolio() {
  const isMobile = useIsMobile()
  const visibleCount = isMobile ? VISIBLE_MOBILE : VISIBLE_DESKTOP
  const [position, setPosition] = useState(0)
  const navigate = useNavigate()
  const last = Math.max(0, artworks.length - visibleCount)
  const startIndex = Math.min(position, last)
  const prev = () => setPosition(startIndex === 0 ? last : startIndex - 1)
  const next = () => setPosition(startIndex === last ? 0 : startIndex + 1)
  const visibleArtworks = artworks.slice(startIndex, startIndex + visibleCount)

  return (
    <section id="portafolio" className={styles.section}>
      <SectionHeading>Portafolio</SectionHeading>
      <div className={styles.carousel}>
        <IconButton aria-label="Obra anterior" onClick={prev}>
          <ArrowLeft />
        </IconButton>
        <div className={styles.grid}>
          {visibleArtworks.map((artwork) => (
            <ArtworkCard
              key={artwork.id}
              artwork={artwork}
              variant="featured"
            />
          ))}
        </div>
        <IconButton aria-label="Obra siguiente" onClick={next}>
          <ArrowRight />
        </IconButton>
      </div>
      <div className={styles.positionContainer} aria-hidden="true">
        {artworks.map(({ id }, i) => (
          <div
            key={id}
            data-visible={i >= startIndex && i < startIndex + visibleCount}
            className={styles.artwork}
          />
        ))}
      </div>
      <div className={styles.more}>
        <Button
          variant="secondary"
          size="lg"
          onClick={() => navigate('/portafolio')}
        >
          Ver portafolio completo
          <ArrowRight size={18} aria-hidden="true" />
        </Button>
      </div>
    </section>
  )
}
export default Portfolio
