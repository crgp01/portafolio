import ResponsiveImage from '../ui/ResponsiveImage'
import styles from './About.module.css'

function About() {
  return (
    <section id="biografia" className={styles.about}>
      {/* Foto */}
      <div className={styles.photo}>
        <ResponsiveImage
          sizes="(max-width: 768px) 95vw, calc(62vw - 6rem)"
          src="/images/foto-cristina.jpg"
          alt="Cristina Rivera Pastrano"
          className={styles.image}
        />

        {/* Texto sobre la foto */}
        <div className={styles.caption}>
          <h2 className={styles.heading}>
            Sobre <em>mi</em>
          </h2>
          <p className={styles.subtitle}>
            De ingeniera de software
            <br />a artista digital
          </p>
        </div>
      </div>

      {/* Texto biográfico */}
      <div className={styles.bio}>
        <p className={styles.paragraph}>
          Después de 10 años trabajando como ingeniera de software decidí que mi
          verdadera pasión es el arte, así que decidí aprender de forma
          autodidacta y dedicar mi carrera a lo que amo
        </p>
      </div>
    </section>
  )
}

export default About
