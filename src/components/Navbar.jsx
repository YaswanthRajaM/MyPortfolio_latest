import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { HiMenu, HiX } from 'react-icons/hi'

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Projects', path: '/projects' },
  { name: 'Services', path: '/services' },
  { name: 'Contact', path: '/contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => setMenuOpen(false), [location])

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      style={{
        position: 'fixed',
        top: 0, left: 0, right: 0,
        zIndex: 1000,
        padding: '0 2rem',
        transition: 'background 0.4s ease, border-color 0.4s ease, backdrop-filter 0.4s ease',
        background: scrolled ? 'rgba(10,10,10,0.85)' : 'transparent',
        backdropFilter: scrolled ? 'blur(24px) saturate(180%)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(255,255,255,0.06)' : 'none',
      }}
    >
      <div style={{
        maxWidth: '1240px', margin: '0 auto',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        height: '72px',
      }}>
        {/* Logo */}
        <Link to="/" style={{ textDecoration: 'none' }}>
          <motion.div whileHover={{ scale: 1.04 }} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{
              width: '34px', height: '34px',
              background: 'linear-gradient(135deg, #c9a882, #a07850)',
              borderRadius: '9px',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontWeight: '700', color: '#0a0a0a', fontSize: '15px',
              fontFamily: 'Playfair Display, serif',
              letterSpacing: '-0.5px',
            }}>Y</div>
            <span style={{
              color: '#f0ece6', fontWeight: '600', fontSize: '17px',
              fontFamily: 'Space Grotesk, sans-serif', letterSpacing: '-0.3px',
            }}>
              Yaswanth<span style={{ color: '#c9a882' }}>.</span>
            </span>
          </motion.div>
        </Link>

        {/* Desktop Nav */}
        <div style={{ display: 'flex', gap: '2.2rem', alignItems: 'center' }} className="desktop-nav">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              style={{
                textDecoration: 'none',
                color: location.pathname === link.path ? '#f0ece6' : 'rgba(240,236,230,0.45)',
                fontSize: '13.5px', fontWeight: '500',
                letterSpacing: '0.2px', position: 'relative',
                fontFamily: 'Space Grotesk, sans-serif',
                transition: 'color 0.2s ease',
              }}
              onMouseEnter={e => { if (location.pathname !== link.path) e.target.style.color = 'rgba(240,236,230,0.8)' }}
              onMouseLeave={e => { if (location.pathname !== link.path) e.target.style.color = 'rgba(240,236,230,0.45)' }}
            >
              {link.name}
              {location.pathname === link.path && (
                <motion.div
                  layoutId="activeNav"
                  style={{
                    position: 'absolute', bottom: '-6px', left: 0, right: 0,
                    height: '1px',
                    background: '#c9a882',
                    borderRadius: '1px',
                  }}
                />
              )}
            </Link>
          ))}
          <Link to="/contact" style={{ textDecoration: 'none' }}>
            <motion.button
              whileHover={{ scale: 1.04, boxShadow: '0 0 20px rgba(201,168,130,0.3)' }}
              whileTap={{ scale: 0.97 }}
              style={{
                background: '#c9a882',
                color: '#0a0a0a', border: 'none',
                padding: '8px 22px', borderRadius: '7px',
                fontSize: '13px', fontWeight: '700', cursor: 'pointer',
                fontFamily: 'Space Grotesk, sans-serif',
                letterSpacing: '0.3px',
              }}
            >Hire Me</motion.button>
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          style={{
            background: 'rgba(255,255,255,0.06)',
            border: '1px solid rgba(255,255,255,0.1)',
            color: '#f0ece6', cursor: 'pointer',
            padding: '7px', borderRadius: '8px', display: 'none',
            lineHeight: 0,
          }}
          className="mobile-menu-btn"
        >
          {menuOpen ? <HiX size={20} /> : <HiMenu size={20} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            style={{
              background: 'rgba(10,10,10,0.97)',
              borderTop: '1px solid rgba(255,255,255,0.06)',
              padding: '0.5rem 0 1.2rem',
              backdropFilter: 'blur(24px)',
            }}
          >
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                style={{
                  display: 'block', padding: '13px 2rem',
                  textDecoration: 'none',
                  color: location.pathname === link.path ? '#c9a882' : 'rgba(240,236,230,0.6)',
                  fontSize: '15px', fontWeight: '500',
                  fontFamily: 'Space Grotesk, sans-serif',
                  borderBottom: '1px solid rgba(255,255,255,0.04)',
                }}
              >{link.name}</Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
        }
      `}</style>
    </motion.nav>
  )
}
