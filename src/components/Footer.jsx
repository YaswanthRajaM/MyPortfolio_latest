import { Link } from 'react-router-dom'
import { FiGithub, FiLinkedin, FiTwitter, FiMail } from 'react-icons/fi'
import { motion } from 'framer-motion'

const socials = [
  { icon: <FiGithub size={16} />, href: 'https://github.com', label: 'GitHub' },
  { icon: <FiLinkedin size={16} />, href: 'https://linkedin.com', label: 'LinkedIn' },
  { icon: <FiTwitter size={16} />, href: 'https://twitter.com', label: 'Twitter' },
  { icon: <FiMail size={16} />, href: 'mailto:hello@yaswanth.dev', label: 'Email' },
]

export default function Footer() {
  return (
    <footer style={{
      background: '#0a0a0a',
      borderTop: '1px solid rgba(255,255,255,0.06)',
      padding: '2rem 2rem',
    }}>
      <div style={{
        maxWidth: '1240px', margin: '0 auto',
        display: 'flex', justifyContent: 'space-between',
        alignItems: 'center', flexWrap: 'wrap', gap: '1.5rem',
      }}>
        {/* Brand */}
        <Link to="/" style={{ textDecoration: 'none' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{
              width: '28px', height: '28px',
              background: 'linear-gradient(135deg, #c9a882, #a07850)',
              borderRadius: '7px',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontWeight: '700', color: '#0a0a0a', fontSize: '12px',
              fontFamily: 'Playfair Display, serif',
            }}>Y</div>
            <span style={{
              color: 'rgba(240,236,230,0.7)', fontWeight: '600', fontSize: '14px',
              fontFamily: 'Space Grotesk, sans-serif',
            }}>
              Yaswanth<span style={{ color: '#c9a882' }}>.</span>
            </span>
          </div>
        </Link>

        {/* Copyright */}
        <p style={{
          color: 'rgba(240,236,230,0.25)', fontSize: '12px',
          fontFamily: 'Space Grotesk, sans-serif', letterSpacing: '0.2px',
        }}>
          © 2025 Yaswanth Raja — All rights reserved
        </p>

        {/* Socials */}
        <div style={{ display: 'flex', gap: '8px' }}>
          {socials.map(s => (
            <motion.a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -2 }}
              aria-label={s.label}
              style={{
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                width: '34px', height: '34px',
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.07)',
                borderRadius: '8px', color: 'rgba(240,236,230,0.4)',
                transition: 'all 0.2s ease', textDecoration: 'none',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.color = '#c9a882'
                e.currentTarget.style.borderColor = 'rgba(201,168,130,0.3)'
                e.currentTarget.style.background = 'rgba(201,168,130,0.07)'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.color = 'rgba(240,236,230,0.4)'
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)'
                e.currentTarget.style.background = 'rgba(255,255,255,0.04)'
              }}
            >
              {s.icon}
            </motion.a>
          ))}
        </div>
      </div>
    </footer>
  )
}
