import styles from './Hero.module.css'

function Hero() {
  return (
    <section className={styles.hero}>
      {/* Columna izquierda — texto */}
      <div className={styles.text}>
        <h1 className={styles.title}>
          Cristina Rivera
          <br />
          Pastrano
        </h1>

        <p className={styles.profession}>Artista digital</p>

        <p className={styles.email}>riverap.cristina@gmail.com</p>
      </div>

      {/* Imagen destacada */}
      <div className={styles.artwork}>
        <div className={styles.frame}>
          <img
            src="/images/paisaje_zorro.png"
            alt="Familia de zorros"
            className={styles.image}
          />
        </div>
      </div>
    </section>
  )
}

export default Hero
