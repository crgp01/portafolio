import styles from './Footer.module.css'

function Footer() {
  return (
    <footer className={styles.footer}>
      {/* Nombre */}
      <h2 className={styles.name}>
        Cristina Rivera
        <br />
        Pastrano
      </h2>

      {/* Subtítulo */}
      <p className={styles.subtitle}>Artista digital / Ingeniera de software</p>

      {/* Email */}

      <a href="mailto:riverap.cristina@gmail.com" className={styles.email}>
        riverap.cristina@gmail.com
      </a>

      {/* Ubicación */}
      <p className={styles.location}>Curacaví, Chile</p>

      {/* Redes sociales */}
      <div className={styles.social}>
        {/* Instagram */}

        <a
          href="https://instagram.com/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Instagram"
          className={styles.link}
        >
          <svg
            width="28"
            height="28"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
            <circle cx="12" cy="12" r="4" />
            <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" />
          </svg>
        </a>

        {/* LinkedIn */}

        <a
          href="https://linkedin.com/in/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
          className={styles.link}
        >
          <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
            <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
            <rect x="2" y="9" width="4" height="12" />
            <circle cx="4" cy="4" r="2" />
          </svg>
        </a>

        {/* GitHub */}

        <a
          href="https://github.com/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
          className={styles.link}
        >
          <svg
            width="28"
            height="28"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
          </svg>
        </a>
      </div>

      {/* Copyright */}
      <p className={styles.copyright}>
        © {new Date().getFullYear()} Cristina Rivera Pastrano
      </p>
    </footer>
  )
}

export default Footer
