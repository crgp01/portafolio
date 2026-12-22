import ResponsiveImage from '../ui/ResponsiveImage'
import { useState } from 'react'
import type { ContactFormData } from '../../types'
import { sendContact } from './sendContact'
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
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const sending = status === 'sending'

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (sending) return
    const website = new FormData(e.currentTarget).get('website')
    setStatus('sending')
    try {
      await sendContact(form, String(website ?? ''))
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="contacto" className={styles.contact}>
      <div>
        <SectionHeading>Contacto</SectionHeading>
        {status === 'sent' ? (
          <div role="status" className={styles.success}>
            ¡Gracias por tu mensaje! <br />
            Te responderé pronto. 🌿
          </div>
        ) : (
          <form className={styles.form} onSubmit={handleSubmit} aria-busy={sending}>
            <input name="website" hidden tabIndex={-1} autoComplete="off" />
            <Input
              type="text"
              name="nombre"
              maxLength={100}
              readOnly={sending}
              aria-label="Nombre"
              placeholder="Nombre *"
              value={form.nombre}
              onChange={handleChange}
              required
            />
            <Input
              type="text"
              name="apellido"
              maxLength={100}
              readOnly={sending}
              aria-label="Apellido"
              placeholder="Apellido"
              value={form.apellido}
              onChange={handleChange}
            />
            <Input
              type="email"
              name="email"
              maxLength={254}
              readOnly={sending}
              aria-label="Email"
              placeholder="Email *"
              value={form.email}
              onChange={handleChange}
              required
            />
            <Input
              type="tel"
              name="telefono"
              maxLength={40}
              readOnly={sending}
              aria-label="No de teléfono"
              placeholder="No de teléfono"
              value={form.telefono}
              onChange={handleChange}
            />
            <Textarea
              name="mensaje"
              maxLength={4000}
              readOnly={sending}
              aria-label="Tu mensaje"
              placeholder="Tu mensaje *"
              value={form.mensaje}
              onChange={handleChange}
              required
            />
            {status === 'error' && (
              <p role="alert">
                No pudimos confirmar el envío. Puedes escribir a{' '}
                <a href="mailto:riverap.cristina@gmail.com">riverap.cristina@gmail.com</a>.
              </p>
            )}
            <Button type="submit" disabled={sending}>
              {sending ? 'Enviando…' : 'Enviar mensaje'}
            </Button>
          </form>
        )}
      </div>

      <ResponsiveImage
        sizes="(max-width: 768px) 1px, calc(62vw - 7rem)"
        className={styles.image}
        src="/images/manzana.png"
        alt=""
      />
    </section>
  )
}
export default Contact
