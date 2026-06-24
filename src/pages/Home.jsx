import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { FiArrowRight, FiArrowUpRight, FiChevronDown } from 'react-icons/fi'
import {
  SiReact, SiNextdotjs, SiNodedotjs, SiTypescript, SiFlutter,
  SiMongodb, SiFirebase, SiDocker, SiGraphql, SiPostgresql,
  SiVercel, SiFigma, SiTailwindcss, SiStripe,
  SiVuedotjs, SiJavascript, SiSass, SiGit,
} from 'react-icons/si'

const row1 = [
  { icon: SiReact, label: 'React', color: '#61DAFB' },
  { icon: SiNextdotjs, label: 'Next.js', color: '#fff' },
  { icon: SiNodedotjs, label: 'Node.js', color: '#339933' },
  { icon: SiTypescript, label: 'TypeScript', color: '#3178C6' },
  { icon: SiFlutter, label: 'Flutter', color: '#54C5F8' },
  { icon: SiMongodb, label: 'MongoDB', color: '#47A248' },
  { icon: SiVercel, label: 'Vercel', color: '#fff' },
  { icon: SiFigma, label: 'Figma', color: '#F24E1E' },
]
const row2 = [
  { icon: SiJavascript, label: 'JavaScript', color: '#F7DF1E' },
  { icon: SiPostgresql, label: 'PostgreSQL', color: '#4169E1' },
  { icon: SiFirebase, label: 'Firebase', color: '#FFCA28' },
  { icon: SiDocker, label: 'Docker', color: '#2496ED' },
  { icon: SiGraphql, label: 'GraphQL', color: '#E10098' },
  { icon: SiTailwindcss, label: 'Tailwind', color: '#06B6D4' },
  { icon: SiGit, label: 'Git', color: '#F05032' },
  { icon: SiStripe, label: 'Stripe', color: '#635BFF' },
  { icon: SiSass, label: 'Sass', color: '#CC6699' },
]
const doubled1 = [...row1, ...row1]
const doubled2 = [...row2, ...row2]

const projects = [
  {
    num: '01',
    title: 'Commerce Platform',
    category: 'Full-Stack · Web',
    year: '2024',
    desc: 'End-to-end e-commerce ecosystem with real-time inventory, Stripe payments, and headless CMS.',
    gradient: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)',
    accent: '#4169E1',
  },
  {
    num: '02',
    title: 'FinTech Dashboard',
    category: 'React · Node.js · PostgreSQL',
    year: '2024',
    desc: 'Real-time financial analytics platform serving 50K+ users with sub-100ms query performance.',
    gradient: 'linear-gradient(135deg, #0d1117 0%, #1a2332 50%, #0d2137 100%)',
    accent: '#c9a882',
  },
  {
    num: '03',
    title: 'Mobile Super App',
    category: 'Flutter · Firebase',
    year: '2023',
    desc: 'Cross-platform mobile application with offline-first architecture and 4.8★ App Store rating.',
    gradient: 'linear-gradient(135deg, #1a0a0a 0%, #2d1010 50%, #1a0a1a 100%)',
    accent: '#e05c5c',
  },
]

const services = [
  { num: '01', title: 'Web Applications', desc: 'Scalable, performant web apps built with React, Next.js, and Node.js.' },
  { num: '02', title: 'Mobile Development', desc: 'Cross-platform iOS & Android apps with Flutter and React Native.' },
  { num: '03', title: 'API & Backend', desc: 'Robust REST & GraphQL APIs, microservices, and cloud infrastructure.' },
]

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.8, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] },
  }),
}

export default function Home() {
  return (
    <div style={{ background: '#0a0a0a', minHeight: '100vh' }}>

      {/* ── HERO ─────────────────────────────────────────────────────────────── */}
      <section style={{
        position: 'relative',
        minHeight: '100svh',
        display: 'flex', flexDirection: 'column',
        justifyContent: 'center',
        overflow: 'hidden',
        padding: '0 2rem',
      }}>
        {/* Animated glow blobs */}
        <div style={{
          position: 'absolute', top: '15%', left: '60%',
          width: '600px', height: '600px',
          background: 'radial-gradient(ellipse, rgba(201,168,130,0.12) 0%, transparent 70%)',
          filter: 'blur(60px)',
          animation: 'float-glow 12s ease-in-out infinite',
          pointerEvents: 'none',
        }} />
        <div style={{
          position: 'absolute', top: '50%', left: '10%',
          width: '500px', height: '500px',
          background: 'radial-gradient(ellipse, rgba(86,61,53,0.18) 0%, transparent 70%)',
          filter: 'blur(80px)',
          animation: 'float-glow-2 15s ease-in-out infinite',
          pointerEvents: 'none',
        }} />
        <div style={{
          position: 'absolute', bottom: '10%', right: '15%',
          width: '400px', height: '400px',
          background: 'radial-gradient(ellipse, rgba(201,168,130,0.07) 0%, transparent 70%)',
          filter: 'blur(60px)',
          animation: 'float-glow-3 10s ease-in-out infinite',
          pointerEvents: 'none',
        }} />

        {/* Subtle grid lines */}
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.015) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.015) 1px, transparent 1px)',
          backgroundSize: '80px 80px',
          pointerEvents: 'none',
        }} />

        {/* Content */}
        <div style={{ position: 'relative', zIndex: 1, maxWidth: '1240px', margin: '0 auto', width: '100%', paddingTop: '80px' }}>

          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            style={{ marginBottom: '2.5rem' }}
          >
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: '8px',
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: '100px',
              padding: '6px 16px 6px 10px',
            }}>
              <div style={{
                width: '7px', height: '7px', borderRadius: '50%',
                background: '#4ade80',
                boxShadow: '0 0 8px #4ade80',
                animation: 'pulse 2s ease-in-out infinite',
              }} />
              <span style={{
                color: 'rgba(240,236,230,0.6)', fontSize: '12px',
                fontFamily: 'Space Grotesk, sans-serif', fontWeight: '500',
                letterSpacing: '0.3px',
              }}>Available for new projects</span>
            </div>
          </motion.div>

          {/* Headline */}
          <div style={{ overflow: 'hidden', marginBottom: '2rem' }}>
            {['Crafting Digital', 'Experiences That', 'Move People.'].map((line, i) => (
              <motion.div
                key={line}
                initial={{ y: '110%', opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 1, delay: 0.2 + i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              >
                <h1 style={{
                  fontFamily: 'Playfair Display, serif',
                  fontSize: 'clamp(3.2rem, 7vw, 7.5rem)',
                  fontWeight: i === 2 ? '400' : '700',
                  fontStyle: i === 2 ? 'italic' : 'normal',
                  color: i === 2 ? '#c9a882' : '#f0ece6',
                  lineHeight: 1.05,
                  letterSpacing: i === 0 ? '-2px' : i === 1 ? '-2px' : '-1px',
                  margin: 0,
                }}>
                  {line}
                </h1>
              </motion.div>
            ))}
          </div>

          {/* Sub copy */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            style={{
              color: 'rgba(240,236,230,0.45)',
              fontSize: 'clamp(15px, 1.8vw, 18px)',
              fontFamily: 'Inter, sans-serif',
              fontWeight: '400',
              lineHeight: '1.7',
              maxWidth: '500px',
              marginBottom: '3rem',
            }}
          >
            Full-stack engineer with 10+ years building web &amp; mobile products
            for ambitious startups and global enterprises.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.75 }}
            style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}
          >
            <Link to="/contact" style={{ textDecoration: 'none' }}>
              <motion.button
                whileHover={{ scale: 1.03, boxShadow: '0 0 30px rgba(201,168,130,0.35)' }}
                whileTap={{ scale: 0.97 }}
                style={{
                  display: 'flex', alignItems: 'center', gap: '8px',
                  background: '#c9a882', color: '#0a0a0a',
                  border: 'none', padding: '14px 28px', borderRadius: '9px',
                  fontSize: '14px', fontWeight: '700', cursor: 'pointer',
                  fontFamily: 'Space Grotesk, sans-serif', letterSpacing: '0.2px',
                }}
              >
                Start a Project <FiArrowRight size={15} />
              </motion.button>
            </Link>
            <Link to="/projects" style={{ textDecoration: 'none' }}>
              <motion.button
                whileHover={{ scale: 1.03, borderColor: 'rgba(201,168,130,0.5)', color: '#c9a882' }}
                whileTap={{ scale: 0.97 }}
                style={{
                  display: 'flex', alignItems: 'center', gap: '8px',
                  background: 'transparent', color: 'rgba(240,236,230,0.6)',
                  border: '1px solid rgba(255,255,255,0.12)',
                  padding: '14px 28px', borderRadius: '9px',
                  fontSize: '14px', fontWeight: '600', cursor: 'pointer',
                  fontFamily: 'Space Grotesk, sans-serif',
                  transition: 'all 0.25s ease',
                }}
              >
                View Work <FiArrowUpRight size={15} />
              </motion.button>
            </Link>
          </motion.div>

          {/* Stats row */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 1 }}
            style={{
              display: 'flex', gap: '3rem', flexWrap: 'wrap',
              marginTop: '5rem',
              paddingTop: '2.5rem',
              borderTop: '1px solid rgba(255,255,255,0.07)',
            }}
          >
            {[
              { val: '50+', label: 'Projects Shipped' },
              { val: '10+', label: 'Years Building' },
              { val: '30+', label: 'Clients Served' },
              { val: '99%', label: 'Satisfaction Rate' },
            ].map(s => (
              <div key={s.label}>
                <div style={{
                  fontFamily: 'Playfair Display, serif',
                  fontSize: 'clamp(1.6rem, 3vw, 2.4rem)',
                  fontWeight: '700', color: '#c9a882',
                  lineHeight: 1.1,
                }}>{s.val}</div>
                <div style={{
                  color: 'rgba(240,236,230,0.35)', fontSize: '12px',
                  fontFamily: 'Space Grotesk, sans-serif',
                  letterSpacing: '0.5px', marginTop: '4px',
                  textTransform: 'uppercase',
                }}>{s.label}</div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4 }}
          style={{
            position: 'absolute', bottom: '2.5rem', left: '50%',
            transform: 'translateX(-50%)',
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px',
            color: 'rgba(240,236,230,0.2)',
          }}
        >
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          >
            <FiChevronDown size={18} />
          </motion.div>
        </motion.div>
      </section>

      {/* ── TECH MARQUEE ─────────────────────────────────────────────────────── */}
      <section style={{
        borderTop: '1px solid rgba(255,255,255,0.05)',
        borderBottom: '1px solid rgba(255,255,255,0.05)',
        background: '#0f0f0f',
        padding: '0',
        overflow: 'hidden',
      }}>
        {/* Label */}
        <div style={{
          textAlign: 'center', padding: '2.5rem 0 0',
          color: 'rgba(240,236,230,0.2)',
          fontSize: '11px', letterSpacing: '2.5px',
          fontFamily: 'Space Grotesk, sans-serif',
          fontWeight: '600', textTransform: 'uppercase',
        }}>
          Technologies I Work With
        </div>

        {/* Row 1 — left scroll */}
        <div style={{ overflow: 'hidden', padding: '1.5rem 0 0.8rem', width: '100%' }}>
          <div style={{
            display: 'flex', gap: '12px',
            width: 'max-content',
            animation: 'marqueeL 28s linear infinite',
          }}>
            {doubled1.map((t, i) => (
              <div key={i} style={{
                display: 'flex', alignItems: 'center', gap: '9px',
                background: '#181818',
                border: '1px solid rgba(255,255,255,0.06)',
                borderRadius: '10px',
                padding: '10px 18px',
                whiteSpace: 'nowrap',
                cursor: 'default',
                transition: 'border-color 0.2s',
              }}
              onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(201,168,130,0.25)'}
              onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)'}
              >
                <t.icon size={17} color={t.color} style={{ flexShrink: 0 }} />
                <span style={{
                  fontSize: '13px', fontWeight: '500',
                  color: 'rgba(240,236,230,0.55)',
                  fontFamily: 'Space Grotesk, sans-serif',
                }}>{t.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Row 2 — right scroll */}
        <div style={{ overflow: 'hidden', padding: '0.8rem 0 2.5rem', width: '100%' }}>
          <div style={{
            display: 'flex', gap: '12px',
            width: 'max-content',
            animation: 'marqueeR 32s linear infinite',
          }}>
            {doubled2.map((t, i) => (
              <div key={i} style={{
                display: 'flex', alignItems: 'center', gap: '9px',
                background: '#181818',
                border: '1px solid rgba(255,255,255,0.06)',
                borderRadius: '10px',
                padding: '10px 18px',
                whiteSpace: 'nowrap',
                cursor: 'default',
                transition: 'border-color 0.2s',
              }}
              onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(201,168,130,0.25)'}
              onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)'}
              >
                <t.icon size={17} color={t.color} style={{ flexShrink: 0 }} />
                <span style={{
                  fontSize: '13px', fontWeight: '500',
                  color: 'rgba(240,236,230,0.55)',
                  fontFamily: 'Space Grotesk, sans-serif',
                }}>{t.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SELECTED WORK ────────────────────────────────────────────────────── */}
      <section style={{ padding: '9rem 2rem', maxWidth: '1240px', margin: '0 auto' }}>
        <motion.div
          initial="hidden" whileInView="visible" viewport={{ once: true }}
          variants={fadeUp}
          style={{ marginBottom: '5rem' }}
        >
          <p style={{
            color: '#c9a882', fontSize: '11px', letterSpacing: '3px',
            fontFamily: 'Space Grotesk, sans-serif', fontWeight: '600',
            textTransform: 'uppercase', marginBottom: '1.2rem',
          }}>Selected Work</p>
          <h2 style={{
            fontFamily: 'Playfair Display, serif',
            fontSize: 'clamp(2.4rem, 5vw, 4.5rem)',
            fontWeight: '700', color: '#f0ece6',
            lineHeight: 1.1, letterSpacing: '-1.5px',
          }}>
            Products I've Built
          </h2>
        </motion.div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
          {projects.map((p, i) => (
            <motion.div
              key={p.num}
              initial="hidden" whileInView="visible" viewport={{ once: true }}
              variants={fadeUp} custom={i}
              style={{
                position: 'relative', overflow: 'hidden',
                borderRadius: '16px',
                background: p.gradient,
                border: '1px solid rgba(255,255,255,0.06)',
                cursor: 'pointer',
                height: '360px',
                display: 'flex', flexDirection: 'column', justifyContent: 'flex-end',
                transition: 'transform 0.4s cubic-bezier(0.16,1,0.3,1)',
              }}
              whileHover={{ scale: 1.012 }}
            >
              {/* Number overlay */}
              <div style={{
                position: 'absolute', top: '2rem', left: '2.5rem',
                fontFamily: 'Playfair Display, serif',
                fontSize: '5rem', fontWeight: '700',
                color: 'rgba(255,255,255,0.04)',
                lineHeight: 1, userSelect: 'none',
              }}>{p.num}</div>

              {/* Glow accent */}
              <div style={{
                position: 'absolute', top: '30%', right: '15%',
                width: '300px', height: '300px',
                background: `radial-gradient(ellipse, ${p.accent}20 0%, transparent 70%)`,
                filter: 'blur(40px)',
                pointerEvents: 'none',
              }} />

              {/* Bottom content */}
              <div style={{
                padding: '2.5rem',
                background: 'linear-gradient(to top, rgba(0,0,0,0.8) 0%, transparent 100%)',
              }}>
                <div style={{
                  display: 'flex', alignItems: 'flex-end',
                  justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap',
                }}>
                  <div>
                    <div style={{
                      color: 'rgba(240,236,230,0.4)', fontSize: '11px',
                      fontFamily: 'Space Grotesk, sans-serif',
                      letterSpacing: '1.5px', textTransform: 'uppercase',
                      marginBottom: '0.5rem',
                    }}>{p.category} · {p.year}</div>
                    <h3 style={{
                      fontFamily: 'Playfair Display, serif',
                      fontSize: 'clamp(1.6rem, 3vw, 2.4rem)',
                      fontWeight: '700', color: '#f0ece6',
                      margin: 0, lineHeight: 1.1,
                    }}>{p.title}</h3>
                    <p style={{
                      color: 'rgba(240,236,230,0.45)', fontSize: '14px',
                      fontFamily: 'Inter, sans-serif', lineHeight: '1.6',
                      marginTop: '0.6rem', maxWidth: '500px',
                    }}>{p.desc}</p>
                  </div>
                  <div style={{
                    width: '44px', height: '44px', flexShrink: 0,
                    background: 'rgba(255,255,255,0.06)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '50%',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: '#c9a882',
                  }}>
                    <FiArrowUpRight size={18} />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial="hidden" whileInView="visible" viewport={{ once: true }}
          variants={fadeUp}
          style={{ textAlign: 'center', marginTop: '3.5rem' }}
        >
          <Link to="/projects" style={{ textDecoration: 'none' }}>
            <motion.button
              whileHover={{ scale: 1.03, borderColor: 'rgba(201,168,130,0.4)', color: '#c9a882' }}
              whileTap={{ scale: 0.97 }}
              style={{
                background: 'transparent',
                border: '1px solid rgba(255,255,255,0.1)',
                color: 'rgba(240,236,230,0.5)',
                padding: '13px 32px', borderRadius: '9px',
                fontSize: '13px', fontWeight: '600', cursor: 'pointer',
                fontFamily: 'Space Grotesk, sans-serif',
                transition: 'all 0.25s ease',
                display: 'inline-flex', alignItems: 'center', gap: '8px',
              }}
            >
              View All Projects <FiArrowRight size={14} />
            </motion.button>
          </Link>
        </motion.div>
      </section>

      {/* ── WHAT I DO ────────────────────────────────────────────────────────── */}
      <section style={{
        padding: '9rem 2rem',
        borderTop: '1px solid rgba(255,255,255,0.05)',
        background: '#0a0a0a',
      }}>
        <div style={{ maxWidth: '1240px', margin: '0 auto' }}>
          <motion.div
            initial="hidden" whileInView="visible" viewport={{ once: true }}
            variants={fadeUp}
            style={{ marginBottom: '5rem' }}
          >
            <p style={{
              color: '#c9a882', fontSize: '11px', letterSpacing: '3px',
              fontFamily: 'Space Grotesk, sans-serif', fontWeight: '600',
              textTransform: 'uppercase', marginBottom: '1.2rem',
            }}>Services</p>
            <h2 style={{
              fontFamily: 'Playfair Display, serif',
              fontSize: 'clamp(2.4rem, 5vw, 4.5rem)',
              fontWeight: '700', color: '#f0ece6',
              lineHeight: 1.1, letterSpacing: '-1.5px',
            }}>
              What I Build
            </h2>
          </motion.div>

          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {services.map((s, i) => (
              <motion.div
                key={s.num}
                initial="hidden" whileInView="visible" viewport={{ once: true }}
                variants={fadeUp} custom={i}
                style={{
                  display: 'flex', alignItems: 'flex-start',
                  gap: '3rem', padding: '3rem 0',
                  borderBottom: i < services.length - 1 ? '1px solid rgba(255,255,255,0.05)' : 'none',
                  cursor: 'default',
                }}
                whileHover={{ x: 6 }}
                transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              >
                <div style={{
                  fontFamily: 'Playfair Display, serif',
                  fontSize: '3rem', fontWeight: '700',
                  color: 'rgba(201,168,130,0.2)',
                  lineHeight: 1, flexShrink: 0, width: '80px',
                }}>{s.num}</div>
                <div style={{ flex: 1 }}>
                  <h3 style={{
                    fontFamily: 'Playfair Display, serif',
                    fontSize: 'clamp(1.4rem, 2.5vw, 2rem)',
                    fontWeight: '600', color: '#f0ece6',
                    marginBottom: '0.8rem', lineHeight: 1.2,
                  }}>{s.title}</h3>
                  <p style={{
                    color: 'rgba(240,236,230,0.4)', fontSize: '15px',
                    fontFamily: 'Inter, sans-serif', lineHeight: '1.7',
                    maxWidth: '480px',
                  }}>{s.desc}</p>
                </div>
                <div style={{
                  color: 'rgba(201,168,130,0.3)',
                  alignSelf: 'center', flexShrink: 0,
                }}>
                  <FiArrowRight size={20} />
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial="hidden" whileInView="visible" viewport={{ once: true }}
            variants={fadeUp}
            style={{ marginTop: '3rem' }}
          >
            <Link to="/services" style={{ textDecoration: 'none' }}>
              <motion.button
                whileHover={{ scale: 1.03, borderColor: 'rgba(201,168,130,0.4)', color: '#c9a882' }}
                whileTap={{ scale: 0.97 }}
                style={{
                  background: 'transparent',
                  border: '1px solid rgba(255,255,255,0.1)',
                  color: 'rgba(240,236,230,0.5)',
                  padding: '12px 28px', borderRadius: '9px',
                  fontSize: '13px', fontWeight: '600', cursor: 'pointer',
                  fontFamily: 'Space Grotesk, sans-serif',
                  transition: 'all 0.25s ease',
                  display: 'inline-flex', alignItems: 'center', gap: '8px',
                }}
              >
                All Services <FiArrowRight size={14} />
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ── METRICS ──────────────────────────────────────────────────────────── */}
      <section style={{
        background: '#111111',
        borderTop: '1px solid rgba(255,255,255,0.05)',
        borderBottom: '1px solid rgba(255,255,255,0.05)',
        padding: '6rem 2rem',
      }}>
        <div style={{ maxWidth: '1240px', margin: '0 auto' }}>
          <motion.p
            initial="hidden" whileInView="visible" viewport={{ once: true }}
            variants={fadeUp}
            style={{
              color: 'rgba(240,236,230,0.2)', fontSize: '11px',
              letterSpacing: '3px', textTransform: 'uppercase',
              fontFamily: 'Space Grotesk, sans-serif', fontWeight: '600',
              textAlign: 'center', marginBottom: '4rem',
            }}
          >By The Numbers</motion.p>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '1px',
          }}>
            {[
              { val: '50+', label: 'Projects Shipped' },
              { val: '10+', label: 'Years Building' },
              { val: '30+', label: 'Clients Served' },
              { val: '99%', label: 'Satisfaction Rate' },
            ].map((s, i) => (
              <motion.div
                key={s.label}
                initial="hidden" whileInView="visible" viewport={{ once: true }}
                variants={fadeUp} custom={i}
                style={{ textAlign: 'center', padding: '2rem 1rem' }}
              >
                <div style={{
                  fontFamily: 'Playfair Display, serif',
                  fontSize: 'clamp(2.5rem, 5vw, 4rem)',
                  fontWeight: '700', color: '#c9a882',
                  lineHeight: 1, marginBottom: '0.6rem',
                }}>{s.val}</div>
                <div style={{
                  color: 'rgba(240,236,230,0.3)', fontSize: '12px',
                  fontFamily: 'Space Grotesk, sans-serif',
                  letterSpacing: '1.5px', textTransform: 'uppercase',
                }}>{s.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ────────────────────────────────────────────────────────── */}
      <section style={{
        padding: '10rem 2rem',
        textAlign: 'center',
        position: 'relative', overflow: 'hidden',
      }}>
        {/* Center glow */}
        <div style={{
          position: 'absolute', top: '50%', left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '600px', height: '400px',
          background: 'radial-gradient(ellipse, rgba(201,168,130,0.08) 0%, transparent 70%)',
          filter: 'blur(60px)',
          pointerEvents: 'none',
        }} />

        <div style={{ position: 'relative', zIndex: 1, maxWidth: '700px', margin: '0 auto' }}>
          <motion.p
            initial="hidden" whileInView="visible" viewport={{ once: true }}
            variants={fadeUp}
            style={{
              color: '#c9a882', fontSize: '11px', letterSpacing: '3px',
              fontFamily: 'Space Grotesk, sans-serif', fontWeight: '600',
              textTransform: 'uppercase', marginBottom: '1.5rem',
            }}
          >Let's Collaborate</motion.p>

          <motion.h2
            initial="hidden" whileInView="visible" viewport={{ once: true }}
            variants={fadeUp} custom={1}
            style={{
              fontFamily: 'Playfair Display, serif',
              fontSize: 'clamp(2.5rem, 5.5vw, 5rem)',
              fontWeight: '700', color: '#f0ece6',
              lineHeight: 1.05, letterSpacing: '-2px',
              marginBottom: '1.5rem',
            }}
          >
            Ready to Build<br />
            <span style={{ fontStyle: 'italic', color: '#c9a882' }}>Something Great?</span>
          </motion.h2>

          <motion.p
            initial="hidden" whileInView="visible" viewport={{ once: true }}
            variants={fadeUp} custom={2}
            style={{
              color: 'rgba(240,236,230,0.4)', fontSize: '16px',
              fontFamily: 'Inter, sans-serif', lineHeight: '1.7',
              marginBottom: '3rem',
            }}
          >
            Let's discuss your vision and create a product your users will love.
          </motion.p>

          <motion.div
            initial="hidden" whileInView="visible" viewport={{ once: true }}
            variants={fadeUp} custom={3}
            style={{ display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap' }}
          >
            <Link to="/contact" style={{ textDecoration: 'none' }}>
              <motion.button
                whileHover={{ scale: 1.04, boxShadow: '0 0 40px rgba(201,168,130,0.4)' }}
                whileTap={{ scale: 0.97 }}
                style={{
                  display: 'flex', alignItems: 'center', gap: '8px',
                  background: '#c9a882', color: '#0a0a0a',
                  border: 'none', padding: '15px 34px', borderRadius: '9px',
                  fontSize: '14px', fontWeight: '700', cursor: 'pointer',
                  fontFamily: 'Space Grotesk, sans-serif',
                }}
              >
                Get in Touch <FiArrowRight size={15} />
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.6; transform: scale(0.85); }
        }
      `}</style>
    </div>
  )
}
