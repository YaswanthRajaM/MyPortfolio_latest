import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiExternalLink, FiGithub, FiArrowUpRight } from 'react-icons/fi'

const categories = ['All', 'Web App', 'Mobile App', 'Full Stack']

const projects = [
  {
    title: 'FinTrack Pro',
    desc: 'Personal finance management platform with real-time analytics, budget tracking, and AI-powered spending insights.',
    tags: ['React', 'Node.js', 'MongoDB', 'Chart.js'],
    category: 'Web App',
    year: '2024',
    gradient: 'linear-gradient(135deg, #0d1117 0%, #1a2332 100%)',
    accent: '#4169E1',
    num: '01',
  },
  {
    title: 'MedConnect',
    desc: 'Healthcare mobile app connecting patients with doctors for virtual consultations, prescriptions, and medical records.',
    tags: ['React Native', 'Firebase', 'WebRTC'],
    category: 'Mobile App',
    year: '2024',
    gradient: 'linear-gradient(135deg, #061a12 0%, #0a2e1c 100%)',
    accent: '#10b981',
    num: '02',
  },
  {
    title: 'ShopNest',
    desc: 'Full-featured e-commerce platform with inventory management, Stripe payments, and real-time order tracking.',
    tags: ['Next.js', 'Stripe', 'PostgreSQL', 'Redis'],
    category: 'Full Stack',
    year: '2024',
    gradient: 'linear-gradient(135deg, #1a1200 0%, #2a1e00 100%)',
    accent: '#f59e0b',
    num: '03',
  },
  {
    title: 'TaskFlow',
    desc: 'Project management tool with drag-and-drop kanban boards, team collaboration, and Slack/Jira integrations.',
    tags: ['React', 'Socket.io', 'Node.js'],
    category: 'Web App',
    year: '2023',
    gradient: 'linear-gradient(135deg, #0d0a1a 0%, #1a1230 100%)',
    accent: '#8b5cf6',
    num: '04',
  },
  {
    title: 'FitPulse',
    desc: 'Fitness tracking mobile app with AI-powered workout plans, progress analytics, and wearable device integration.',
    tags: ['Flutter', 'Firebase', 'HealthKit'],
    category: 'Mobile App',
    year: '2023',
    gradient: 'linear-gradient(135deg, #1a0a14 0%, #2a0a20 100%)',
    accent: '#ec4899',
    num: '05',
  },
  {
    title: 'RealEstateHub',
    desc: 'Property listing and management platform with map integration, virtual tours, and mortgage calculator.',
    tags: ['React', 'Next.js', 'Mapbox', 'PostgreSQL'],
    category: 'Full Stack',
    year: '2023',
    gradient: 'linear-gradient(135deg, #041a1a 0%, #062a2a 100%)',
    accent: '#06b6d4',
    num: '06',
  },
]

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.8, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] },
  }),
}

export default function Projects() {
  const [active, setActive] = useState('All')
  const filtered = active === 'All' ? projects : projects.filter(p => p.category === active)

  return (
    <main style={{ paddingTop: '72px', background: '#0a0a0a' }}>

      {/* ── HERO ─────────────────────────────────────────────────────────────── */}
      <section style={{
        padding: '7rem 2rem 5rem',
        maxWidth: '1240px', margin: '0 auto',
        position: 'relative', overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', top: 0, right: '5%',
          width: '500px', height: '400px',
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
        >Portfolio</motion.p>

        <div style={{
          display: 'flex', alignItems: 'flex-end',
          justifyContent: 'space-between', flexWrap: 'wrap', gap: '2rem',
        }}>
          <motion.h1
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            style={{
              fontFamily: 'Playfair Display, serif',
              fontSize: 'clamp(2.8rem, 6vw, 6rem)',
              fontWeight: '700', color: '#f0ece6',
              lineHeight: 1.05, letterSpacing: '-2px',
            }}
          >
            Selected<br />
            <span style={{ fontStyle: 'italic', color: '#c9a882' }}>Work</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            style={{
              color: 'rgba(240,236,230,0.4)', fontSize: '15px',
              fontFamily: 'Inter, sans-serif', lineHeight: '1.7',
              maxWidth: '400px', marginBottom: '0.5rem',
            }}
          >
            A curated selection of web and mobile applications built for clients and personal projects.
          </motion.p>
        </div>
      </section>

      {/* ── FILTER TABS ──────────────────────────────────────────────────────── */}
      <div style={{
        borderTop: '1px solid rgba(255,255,255,0.05)',
        borderBottom: '1px solid rgba(255,255,255,0.05)',
        padding: '0 2rem',
        background: '#0f0f0f',
      }}>
        <div style={{
          maxWidth: '1240px', margin: '0 auto',
          display: 'flex', gap: '0',
        }}>
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              style={{
                padding: '1.1rem 1.5rem',
                background: 'transparent',
                border: 'none',
                borderBottom: active === cat ? '2px solid #c9a882' : '2px solid transparent',
                color: active === cat ? '#c9a882' : 'rgba(240,236,230,0.35)',
                fontSize: '13px', fontWeight: '600',
                cursor: 'pointer', transition: 'all 0.2s ease',
                fontFamily: 'Space Grotesk, sans-serif',
                letterSpacing: '0.3px',
                marginBottom: '-1px',
              }}
              onMouseEnter={e => { if (active !== cat) e.target.style.color = 'rgba(240,236,230,0.65)' }}
              onMouseLeave={e => { if (active !== cat) e.target.style.color = 'rgba(240,236,230,0.35)' }}
            >{cat}</button>
          ))}
        </div>
      </div>

      {/* ── PROJECTS GRID ────────────────────────────────────────────────────── */}
      <div style={{ maxWidth: '1240px', margin: '0 auto', padding: '4rem 2rem 8rem' }}>
        <motion.div
          layout
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(360px, 1fr))',
            gap: '1.5px',
          }}
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <motion.div
                key={project.title}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
                style={{
                  position: 'relative', overflow: 'hidden',
                  background: project.gradient,
                  border: '1px solid rgba(255,255,255,0.05)',
                  borderRadius: '16px', cursor: 'pointer',
                  height: '420px',
                  display: 'flex', flexDirection: 'column', justifyContent: 'flex-end',
                  transition: 'transform 0.4s cubic-bezier(0.16,1,0.3,1)',
                }}
                whileHover={{ scale: 1.015 }}
              >
                {/* Number watermark */}
                <div style={{
                  position: 'absolute', top: '1.5rem', left: '1.8rem',
                  fontFamily: 'Playfair Display, serif',
                  fontSize: '4.5rem', fontWeight: '700',
                  color: 'rgba(255,255,255,0.04)', lineHeight: 1,
                  userSelect: 'none',
                }}>{project.num}</div>

                {/* Accent glow */}
                <div style={{
                  position: 'absolute', top: '20%', right: '10%',
                  width: '250px', height: '250px',
                  background: `radial-gradient(ellipse, ${project.accent}25 0%, transparent 70%)`,
                  filter: 'blur(40px)', pointerEvents: 'none',
                }} />

                {/* Category badge */}
                <div style={{
                  position: 'absolute', top: '1.5rem', right: '1.5rem',
                  background: 'rgba(255,255,255,0.06)',
                  border: '1px solid rgba(255,255,255,0.09)',
                  borderRadius: '6px', padding: '4px 10px',
                  fontSize: '10px', fontWeight: '600',
                  fontFamily: 'Space Grotesk, sans-serif',
                  color: 'rgba(240,236,230,0.5)',
                  letterSpacing: '0.5px', textTransform: 'uppercase',
                }}>{project.category}</div>

                {/* Bottom content */}
                <div style={{
                  padding: '2rem',
                  background: 'linear-gradient(to top, rgba(0,0,0,0.85) 0%, transparent 100%)',
                }}>
                  <div style={{
                    color: 'rgba(240,236,230,0.3)', fontSize: '11px',
                    fontFamily: 'Space Grotesk, sans-serif',
                    letterSpacing: '1.5px', textTransform: 'uppercase',
                    marginBottom: '0.5rem',
                  }}>{project.year}</div>
                  <h3 style={{
                    fontFamily: 'Playfair Display, serif',
                    fontSize: '1.7rem', fontWeight: '700', color: '#f0ece6',
                    marginBottom: '0.6rem', lineHeight: 1.1,
                  }}>{project.title}</h3>
                  <p style={{
                    color: 'rgba(240,236,230,0.45)', fontSize: '13px',
                    fontFamily: 'Inter, sans-serif', lineHeight: '1.6',
                    marginBottom: '1.2rem',
                  }}>{project.desc}</p>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '1.2rem' }}>
                    {project.tags.map(tag => (
                      <span key={tag} style={{
                        background: 'rgba(255,255,255,0.06)',
                        border: '1px solid rgba(255,255,255,0.08)',
                        color: 'rgba(240,236,230,0.45)',
                        padding: '3px 9px', borderRadius: '5px',
                        fontSize: '10px', fontWeight: '500',
                        fontFamily: 'Space Grotesk, sans-serif',
                      }}>{tag}</span>
                    ))}
                  </div>

                  <div style={{ display: 'flex', gap: '8px' }}>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      style={{
                        display: 'flex', alignItems: 'center', gap: '5px',
                        background: 'rgba(255,255,255,0.08)',
                        border: '1px solid rgba(255,255,255,0.1)',
                        color: '#f0ece6', padding: '7px 14px',
                        borderRadius: '7px', fontSize: '12px',
                        fontWeight: '600', cursor: 'pointer',
                        fontFamily: 'Space Grotesk, sans-serif',
                      }}
                    ><FiExternalLink size={12} /> Demo</motion.button>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      style={{
                        display: 'flex', alignItems: 'center', gap: '5px',
                        background: 'transparent',
                        border: '1px solid rgba(255,255,255,0.08)',
                        color: 'rgba(240,236,230,0.5)', padding: '7px 12px',
                        borderRadius: '7px', fontSize: '12px', cursor: 'pointer',
                        fontFamily: 'Space Grotesk, sans-serif',
                      }}
                    ><FiGithub size={13} /></motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </main>
  )
}
