import { useState } from 'react'
import { motion } from 'framer-motion'
import { FiMail, FiSend, FiGithub, FiLinkedin, FiTwitter, FiArrowUpRight } from 'react-icons/fi'

const socials = [
  { icon: <FiGithub size={18} />, href: 'https://github.com', label: 'GitHub' },
  { icon: <FiLinkedin size={18} />, href: 'https://linkedin.com', label: 'LinkedIn' },
  { icon: <FiTwitter size={18} />, href: 'https://twitter.com', label: 'Twitter' },
]

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.8, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] },
  }),
}

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [sending, setSending] = useState(false)
  const [focused, setFocused] = useState(null)

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async e => {
    e.preventDefault()
    setSending(true)
    await new Promise(r => setTimeout(r, 1500))
    setSending(false)
    setSubmitted(true)
  }

  const fieldStyle = (name) => ({
    width: '100%',
    background: 'transparent',
    border: 'none',
    borderBottom: `1px solid ${focused === name ? 'rgba(201,168,130,0.6)' : 'rgba(255,255,255,0.1)'}`,
    padding: '12px 0',
    color: '#f0ece6',
    fontSize: '15px',
    outline: 'none',
    transition: 'border-color 0.25s ease',
    fontFamily: 'Inter, sans-serif',
    caretColor: '#c9a882',
  })

  const labelStyle = {
    display: 'block',
    color: 'rgba(240,236,230,0.3)',
    fontSize: '11px',
    fontWeight: '600',
    marginBottom: '4px',
    fontFamily: 'Space Grotesk, sans-serif',
    letterSpacing: '1.5px',
    textTransform: 'uppercase',
  }

  return (
    <main style={{ paddingTop: '72px', background: '#0a0a0a' }}>
      <section style={{
        minHeight: 'calc(100vh - 72px)',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '0',
      }}>

        {/* ── LEFT ───────────────────────────────────────────────────────── */}
        <div style={{
          padding: 'clamp(4rem, 8vw, 8rem) 2rem clamp(4rem, 8vw, 8rem) clamp(2rem, 8vw, 8rem)',
          borderRight: '1px solid rgba(255,255,255,0.05)',
          position: 'relative', overflow: 'hidden',
          display: 'flex', flexDirection: 'column', justifyContent: 'center',
        }}>
          {/* Glow */}
          <div style={{
            position: 'absolute', bottom: '10%', left: '-10%',
            width: '400px', height: '400px',
            background: 'radial-gradient(ellipse, rgba(201,168,130,0.07) 0%, transparent 70%)',
            filter: 'blur(60px)', pointerEvents: 'none',
          }} />

          <motion.p
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            style={{
              color: '#c9a882', fontSize: '11px', letterSpacing: '3px',
              fontFamily: 'Space Grotesk, sans-serif', fontWeight: '600',
              textTransform: 'uppercase', marginBottom: '1.5rem',
            }}
          >Contact</motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            style={{
              fontFamily: 'Playfair Display, serif',
              fontSize: 'clamp(2.8rem, 5.5vw, 5.5rem)',
              fontWeight: '700', color: '#f0ece6',
              lineHeight: 1.05, letterSpacing: '-2px',
              marginBottom: '2rem',
            }}
          >
            Let's<br />
            <span style={{ fontStyle: 'italic', color: '#c9a882' }}>Talk.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            style={{
              color: 'rgba(240,236,230,0.4)', fontSize: '15px',
              fontFamily: 'Inter, sans-serif', lineHeight: '1.8',
              maxWidth: '380px', marginBottom: '3rem',
            }}
          >
            Have a project in mind, or just want to say hello? Drop me a message and I'll respond within 24 hours.
          </motion.p>

          {/* Email */}
          <motion.a
            href="mailto:hello@yaswanth.dev"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45 }}
            whileHover={{ x: 4 }}
            style={{
              display: 'inline-flex', alignItems: 'center', gap: '10px',
              color: '#f0ece6', textDecoration: 'none',
              marginBottom: '3rem',
            }}
          >
            <FiMail size={16} style={{ color: '#c9a882' }} />
            <span style={{
              fontFamily: 'Space Grotesk, sans-serif',
              fontSize: '15px', fontWeight: '500',
            }}>hello@yaswanth.dev</span>
            <FiArrowUpRight size={14} style={{ color: '#c9a882' }} />
          </motion.a>

          {/* Socials */}
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.55 }}
            style={{ display: 'flex', gap: '10px' }}
          >
            {socials.map(s => (
              <motion.a
                key={s.label}
                href={s.href} target="_blank" rel="noopener noreferrer"
                whileHover={{ y: -3 }} aria-label={s.label}
                style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  width: '42px', height: '42px',
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  borderRadius: '10px', color: 'rgba(240,236,230,0.4)',
                  textDecoration: 'none', transition: 'all 0.2s',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.color = '#c9a882'
                  e.currentTarget.style.borderColor = 'rgba(201,168,130,0.3)'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.color = 'rgba(240,236,230,0.4)'
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'
                }}
              >{s.icon}</motion.a>
            ))}
          </motion.div>
        </div>

        {/* ── RIGHT — FORM ───────────────────────────────────────────────── */}
        <div style={{
          padding: 'clamp(4rem, 8vw, 8rem) clamp(2rem, 8vw, 8rem) clamp(4rem, 8vw, 8rem) 2rem',
          display: 'flex', flexDirection: 'column', justifyContent: 'center',
          background: '#0a0a0a',
        }}>
          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              style={{ maxWidth: '480px' }}
            >
              <div style={{
                width: '60px', height: '60px',
                background: 'rgba(201,168,130,0.1)',
                border: '1px solid rgba(201,168,130,0.25)',
                borderRadius: '50%',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                marginBottom: '2rem',
              }}>
                <FiSend size={22} style={{ color: '#c9a882' }} />
              </div>
              <h3 style={{
                fontFamily: 'Playfair Display, serif',
                fontSize: '2rem', fontWeight: '700', color: '#f0ece6',
                marginBottom: '0.8rem',
              }}>Message Sent</h3>
              <p style={{
                color: 'rgba(240,236,230,0.4)', fontSize: '15px',
                fontFamily: 'Inter, sans-serif', lineHeight: '1.7',
                marginBottom: '2rem',
              }}>
                Thank you for reaching out. I'll get back to you within 24 hours.
              </p>
              <button
                onClick={() => { setSubmitted(false); setForm({ name: '', email: '', subject: '', message: '' }) }}
                style={{
                  background: 'transparent',
                  border: '1px solid rgba(255,255,255,0.1)',
                  color: 'rgba(240,236,230,0.5)',
                  padding: '10px 22px', borderRadius: '8px',
                  cursor: 'pointer', fontSize: '13px',
                  fontFamily: 'Space Grotesk, sans-serif', fontWeight: '600',
                }}
              >Send Another</button>
            </motion.div>
          ) : (
            <motion.form
              onSubmit={handleSubmit}
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              style={{ maxWidth: '480px' }}
            >
              <h2 style={{
                fontFamily: 'Playfair Display, serif',
                fontSize: '1.8rem', fontWeight: '600', color: '#f0ece6',
                marginBottom: '2.5rem',
              }}>Send a Message</h2>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginBottom: '2rem' }}>
                <div>
                  <label style={labelStyle}>Name</label>
                  <input
                    name="name" value={form.name} onChange={handleChange} required
                    placeholder="Your name"
                    style={fieldStyle('name')}
                    onFocus={() => setFocused('name')}
                    onBlur={() => setFocused(null)}
                  />
                </div>
                <div>
                  <label style={labelStyle}>Email</label>
                  <input
                    name="email" type="email" value={form.email} onChange={handleChange} required
                    placeholder="your@email.com"
                    style={fieldStyle('email')}
                    onFocus={() => setFocused('email')}
                    onBlur={() => setFocused(null)}
                  />
                </div>
              </div>

              <div style={{ marginBottom: '2rem' }}>
                <label style={labelStyle}>Subject</label>
                <input
                  name="subject" value={form.subject} onChange={handleChange}
                  placeholder="Project inquiry..."
                  style={fieldStyle('subject')}
                  onFocus={() => setFocused('subject')}
                  onBlur={() => setFocused(null)}
                />
              </div>

              <div style={{ marginBottom: '3rem' }}>
                <label style={labelStyle}>Message</label>
                <textarea
                  name="message" value={form.message} onChange={handleChange} required
                  placeholder="Tell me about your project..."
                  rows={5}
                  style={{ ...fieldStyle('message'), resize: 'none' }}
                  onFocus={() => setFocused('message')}
                  onBlur={() => setFocused(null)}
                />
              </div>

              <motion.button
                type="submit" disabled={sending}
                whileHover={{ scale: 1.02, boxShadow: '0 0 30px rgba(201,168,130,0.3)' }}
                whileTap={{ scale: 0.98 }}
                style={{
                  width: '100%',
                  background: sending ? 'rgba(201,168,130,0.5)' : '#c9a882',
                  color: '#0a0a0a', border: 'none',
                  padding: '15px', borderRadius: '9px',
                  fontSize: '14px', fontWeight: '700',
                  cursor: sending ? 'not-allowed' : 'pointer',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                  fontFamily: 'Space Grotesk, sans-serif',
                }}
              >
                {sending ? 'Sending...' : <><FiSend size={15} /> Send Message</>}
              </motion.button>
            </motion.form>
          )}
        </div>
      </section>
    </main>
  )
}
