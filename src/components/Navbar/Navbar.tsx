import { useLocation, Link } from 'react-router-dom'
import styles from './Navbar.module.css'

function Navbar() {
  const location = useLocation()
  const isGallery = location.pathname === '/portafolio'

  return (
    <nav className={styles.nav}>
      {/* Logo */}
      <Link to="/" className={styles.logo}>
        Cristina Rivera Pastrano
      </Link>

      {/* Links */}
      {isGallery ? (
        <Link to="/" className={styles.home}>
          ← INICIO
        </Link>
      ) : (
        <ul className={styles.links}>
          {[
            { short: 'BIO', label: 'BIOGRAFÍA', id: 'biografia' },
            { short: 'OBRAS', label: 'PORTAFOLIO', id: 'portafolio' },
            { short: 'CONTACTO', label: 'CONTACTO', id: 'contacto' },
          ].map(({ label, short, id }) => (
            <li key={id}>
              <a href={`#${id}`} className={styles.link}>
                <span className={styles.long}>{label}</span>
                <span className={styles.short}>{short}</span>
              </a>
            </li>
          ))}
        </ul>
      )}
    </nav>
  )
}

export default Navbar
