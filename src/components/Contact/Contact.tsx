import { useState } from 'react'
import type { ContactFormData } from '../../types'
import styles from './Contact.module.css'
import { Input, Textarea } from '../ui/Input'
import SectionHeading from '../ui/SectionHeading'
import Button from '../ui/Button'

function Contact() {
  const [form, setForm] = useState<ContactFormData>({
    nombre: '',
    apellido: '',
    email: '',
    telefono: '',
    mensaje: '',
  })
  const [enviado, setEnviado] = useState(false)

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // TODO: Conectar el formulario al servicio de envío.
    setEnviado(true)
  }

  return (
    <section id="contacto" className={styles.contact}>
      <div>
        <SectionHeading>Contacto</SectionHeading>
        {enviado ? (
          <div role="status" className={styles.success}>
            ¡Gracias por tu mensaje! <br />
            Te responderé pronto. 🌿
          </div>
        ) : (
          <form className={styles.form} onSubmit={handleSubmit}>
            <Input
              type="text"
              name="nombre"
              aria-label="Nombre"
              placeholder="Nombre *"
              value={form.nombre}
              onChange={handleChange}
              required
            />
            <Input
              type="text"
              name="apellido"
              aria-label="Apellido"
              placeholder="Apellido"
              value={form.apellido}
              onChange={handleChange}
            />
            <Input
              type="email"
              name="email"
              aria-label="Email"
              placeholder="Email *"
              value={form.email}
              onChange={handleChange}
              required
            />
            <Input
              type="tel"
              name="telefono"
              aria-label="No de teléfono"
              placeholder="No de teléfono"
              value={form.telefono}
              onChange={handleChange}
            />
            <Textarea
              name="mensaje"
              aria-label="Tu mensaje"
              placeholder="Tu mensaje *"
              value={form.mensaje}
              onChange={handleChange}
              required
            />
            <Button type="submit">Enviar mensaje</Button>
          </form>
        )}
      </div>

      <img
        className={styles.image}
        src="/images/manzana.png"
        loading="lazy"
        alt=""
      />
    </section>
  )
}
export default Contact
