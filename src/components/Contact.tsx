import { useState } from 'react'
import type { ContactFormData } from '../types'
import useIsMobile from '../hooks/useIsMobile'
import Button from './ui/Button'

function Contact() {
  const isMobile = useIsMobile()
  const [form, setForm] = useState<ContactFormData>({
    nombre: '',
    apellido: '',
    email: '',
    telefono: '',
    mensaje: '',
  })
  const [enviado, setEnviado] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Formulario enviado:', form)
    setEnviado(true)
  }

  const inputStyle = {
    width: '100%',
    padding: '0.85rem 1rem',
    border: '1px solid var(--border)',
    borderRadius: '2px',
    backgroundColor: 'transparent',
    fontFamily: 'var(--font-sans)',
    fontSize: '0.95rem',
    color: 'var(--brown-dark)',
    outline: 'none',
  }

  return (
    <section id="contacto" style={{
      minHeight: '100vh',
      padding: isMobile ? '3rem 1.5rem' : '0 4rem',
      display: 'grid',
      gridTemplateColumns: isMobile ? '1fr' : '35% 65%',
      gap: isMobile ? '2rem' : '4rem',
      alignItems: 'center',
    }}>

      {/* Formulario */}
      <div>
        <h2 style={{
          fontFamily: 'var(--font-serif)',
          fontSize: isMobile ? '2.5rem' : 'clamp(2.5rem, 5vw, 4rem)',
          fontWeight: 300,
          color: 'var(--brown-dark)',
          marginBottom: '2.5rem',
        }}>
          Contacto
        </h2>

        {enviado ? (
          <div style={{
            fontFamily: 'var(--font-serif)',
            fontSize: '1.3rem',
            fontWeight: 300,
            color: 'var(--brown-medium)',
            lineHeight: 1.8,
          }}>
            ¡Gracias por tu mensaje! <br />
            Te responderé pronto. 🌿
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}
          >
            <input
              style={inputStyle}
              type="text"
              name="nombre"
              placeholder="Nombre *"
              value={form.nombre}
              onChange={handleChange}
              required
            />
            <input
              style={inputStyle}
              type="text"
              name="apellido"
              placeholder="Apellido"
              value={form.apellido}
              onChange={handleChange}
            />
            <input
              style={inputStyle}
              type="email"
              name="email"
              placeholder="Email *"
              value={form.email}
              onChange={handleChange}
              required
            />
            <input
              style={inputStyle}
              type="tel"
              name="telefono"
              placeholder="No de teléfono"
              value={form.telefono}
              onChange={handleChange}
            />
            <textarea
              style={{ ...inputStyle, minHeight: '130px', resize: 'vertical' }}
              name="mensaje"
              placeholder="Tu mensaje *"
              value={form.mensaje}
              onChange={handleChange}
              required
            />
            <Button type="submit">
              Enviar mensaje
            </Button>
          </form>
        )}
      </div>

      {/* Imagen decorativa — oculta en móvil */}
      {!isMobile && (
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          maxWidth: '95%'
        }}>
          <img
            src="/images/manzana.png"
            alt="obra decorativa"
            style={{
              width: '100%',
              borderRadius: '2px',
              border: '1px solid var(--border)',
            }}
          />
        </div>
      )}

    </section>
  )
}

export default Contact