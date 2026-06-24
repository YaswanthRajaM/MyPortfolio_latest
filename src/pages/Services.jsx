import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { FiArrowRight } from 'react-icons/fi'

const services = [
  {
    num: '01',
    title: 'Web Application Development',
    desc: 'Custom web applications built with React and Next.js — from MVPs to enterprise-scale systems. Every line of code optimized for performance, accessibility, and long-term maintainability.',
    tags: ['React', 'Next.js', 'TypeScript', 'Node.js'],
  },
  {
    num: '02',
    title: 'Mobile App Development',
    desc: 'Cross-platform iOS & Android apps using Flutter and React Native. Native performance, beautiful interfaces, and seamless App Store deployment.',
    tags: ['Flutter', 'React Native', 'Firebase', 'iOS', 'Android'],
  },
  {
    num: '03',
    title: 'Backend & API Engineering',
    desc: 'Scalable REST and GraphQL APIs, database architecture, authentication systems, and third-party integrations that power modern applications.',
    tags: ['Node.js', 'GraphQL', 'PostgreSQL', 'MongoDB', 'Redis'],
  },
  {
    num: '04',
    title: 'Cloud & DevOps',
    desc: 'CI/CD pipelines, Docker containerization, AWS infrastructure setup, and performance monitoring for reliable, globally distributed applications.',
    tags: ['AWS', 'Docker', 'GitHub Actions', 'Vercel'],
  },
  {
    num: '05',
    title: 'UI/UX Design & Prototyping',
    desc: 'Design systems, wireframes, and interactive prototypes in Figma that align business goals with user needs — before a single line of code is written.',
    tags: ['Figma', 'Design Systems', 'Prototyping', 'User Research'],
  },
  {
    num: '06',
    title: 'Technical Consulting',
    desc: 'Architecture reviews, technology selection, team mentoring, and code audits. I help teams build things right — not just fast.',
    tags: ['Architecture', 'Code Review', 'Team Mentoring', 'Tech Strategy'],
  },
]

const process = [
  { step: '01', title: 'Discovery', desc: 'Deep-dive into your goals, users, and technical constraints to define exactly what we\'re building and why.' },
  { step: '02', title: 'Architecture', desc: 'Design the system: tech stack selection, data models, API contracts, and a clear milestone roadmap.' },
  { step: '03', title: 'Build', desc: 'Iterative development with weekly demos. You always know what\'s happening and can redirect at any point.' },
  { step: '04', title: 'Ship & Support', desc: 'Production deployment, monitoring setup, and hands-on support to ensure a smooth and successful launch.' },
]

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.8, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] },
  }),
}

export default function Services() {
  return (
    <main style={{ paddingTop: '72px', background: '#0a0a0a' }}>

      {/* ── HERO ─────────────────────────────────────────────────────────────── */}
      <section style={{
        padding: '7rem 2rem 6rem',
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
        >What I Offer</motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          style={{
            fontFamily: 'Playfair Display, serif',
            fontSize: 'clamp(2.8rem, 6vw, 6rem)',
            fontWeight: '700', color: '#f0ece6',
            lineHeight: 1.05, letterSpacing: '-2px',
            maxWidth: '750px', marginBottom: '1.5rem',
          }}
        >
          Services &<br />
          <span style={{ fontStyle: 'italic', color: '#c9a882' }}>Expertise</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          style={{
            color: 'rgba(240,236,230,0.4)', fontSize: '16px',
            fontFamily: 'Inter, sans-serif', lineHeight: '1.7',
            maxWidth: '500px',
          }}
        >
          From concept to deployment — I provide end-to-end development services tailored precisely to your product and vision.
        </motion.p>
      </section>

      {/* ── SERVICES LIST ────────────────────────────────────────────────────── */}
      <section style={{
        borderTop: '1px solid rgba(255,255,255,0.05)',
        padding: '0 2rem',
        maxWidth: '1240px', margin: '0 auto',
      }}>
        {services.map((s, i) => (
          <motion.div
            key={s.num}
            initial="hidden" whileInView="visible" viewport={{ once: true }}
            variants={fadeUp} custom={i}
            style={{
              display: 'grid',
              gridTemplateColumns: 'clamp(60px,8%,100px) 1fr clamp(160px,30%,340px)',
              gap: '2.5rem', alignItems: 'start',
              padding: '3.5rem 0',
              borderBottom: '1px solid rgba(255,255,255,0.05)',
              cursor: 'default',
            }}
          >
            {/* Number */}
            <div style={{
              fontFamily: 'Playfair Display, serif',
              fontSize: '2.5rem', fontWeight: '700',
              color: 'rgba(201,168,130,0.15)',
              lineHeight: 1, paddingTop: '4px',
            }}>{s.num}</div>

            {/* Title + desc */}
            <div>
              <h2 style={{
                fontFamily: 'Playfair Display, serif',
                fontSize: 'clamp(1.3rem, 2.5vw, 2rem)',
                fontWeight: '600', color: '#f0ece6',
                marginBottom: '0.9rem', lineHeight: 1.2,
              }}>{s.title}</h2>
              <p style={{
                color: 'rgba(240,236,230,0.4)', fontSize: '14px',
                fontFamily: 'Inter, sans-serif', lineHeight: '1.75',
                maxWidth: '480px',
              }}>{s.desc}</p>
            </div>

            {/* Tags */}
            <div style={{
              display: 'flex', flexWrap: 'wrap', gap: '7px',
              paddingTop: '4px',
            }}>
              {s.tags.map(tag => (
                <span key={tag} style={{
                  padding: '5px 12px',
                  background: '#181818',
                  border: '1px solid rgba(255,255,255,0.07)',
                  borderRadius: '6px',
                  color: 'rgba(240,236,230,0.4)',
                  fontSize: '11px', fontWeight: '500',
                  fontFamily: 'Space Grotesk, sans-serif',
                }}>{tag}</span>
              ))}
            </div>
          </motion.div>
        ))}
      </section>

      {/* ── PROCESS ──────────────────────────────────────────────────────────── */}
      <section style={{
        padding: '8rem 2rem',
        background: '#0f0f0f',
        borderTop: '1px solid rgba(255,255,255,0.05)',
        marginTop: '2rem',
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
            }}>How I Work</p>
            <h2 style={{
              fontFamily: 'Playfair Display, serif',
              fontSize: 'clamp(2rem, 4vw, 3.5rem)',
              fontWeight: '700', color: '#f0ece6',
              lineHeight: 1.1, letterSpacing: '-1.5px',
            }}>My Process</h2>
          </motion.div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '1.5px',
          }}>
            {process.map((p, i) => (
              <motion.div
                key={p.step}
                initial="hidden" whileInView="visible" viewport={{ once: true }}
                variants={fadeUp} custom={i}
                style={{
                  background: '#181818',
                  border: '1px solid rgba(255,255,255,0.06)',
                  borderRadius: '16px', padding: '2.5rem',
                  position: 'relative', overflow: 'hidden',
                }}
              >
                <div style={{
                  position: 'absolute', top: '-15px', right: '-10px',
                  fontFamily: 'Playfair Display, serif',
                  fontSize: '7rem', fontWeight: '700',
                  color: 'rgba(255,255,255,0.025)', lineHeight: 1, userSelect: 'none',
                }}>{p.step}</div>

                <div style={{
                  fontSize: '11px', fontWeight: '700', color: '#c9a882',
                  marginBottom: '1rem', letterSpacing: '1.5px',
                  fontFamily: 'Space Grotesk, sans-serif', textTransform: 'uppercase',
                }}>{p.step}</div>

                <h3 style={{
                  fontFamily: 'Playfair Display, serif',
                  fontSize: '1.3rem', fontWeight: '600', color: '#f0ece6',
                  marginBottom: '0.8rem',
                }}>{p.title}</h3>
                <p style={{
                  color: 'rgba(240,236,230,0.4)', fontSize: '13.5px',
                  fontFamily: 'Inter, sans-serif', lineHeight: '1.75',
                }}>{p.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────────────────────── */}
      <section style={{
        padding: '8rem 2rem',
        textAlign: 'center', position: 'relative', overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', top: '50%', left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '500px', height: '350px',
          background: 'radial-gradient(ellipse, rgba(201,168,130,0.07) 0%, transparent 70%)',
          filter: 'blur(50px)', pointerEvents: 'none',
        }} />
        <div style={{ position: 'relative', zIndex: 1, maxWidth: '600px', margin: '0 auto' }}>
          <motion.h2
            initial="hidden" whileInView="visible" viewport={{ once: true }}
            variants={fadeUp}
            style={{
              fontFamily: 'Playfair Display, serif',
              fontSize: 'clamp(2rem, 4.5vw, 4rem)',
              fontWeight: '700', color: '#f0ece6',
              lineHeight: 1.1, letterSpacing: '-1.5px',
              marginBottom: '1.2rem',
            }}
          >
            Have a Project<br />
            <span style={{ fontStyle: 'italic', color: '#c9a882' }}>in Mind?</span>
          </motion.h2>

          <motion.p
            initial="hidden" whileInView="visible" viewport={{ once: true }}
            variants={fadeUp} custom={1}
            style={{
              color: 'rgba(240,236,230,0.4)', fontSize: '15px',
              fontFamily: 'Inter, sans-serif', lineHeight: '1.7',
              marginBottom: '2.5rem',
            }}
          >
            Let's discuss your requirements and bring your vision to life.
          </motion.p>

          <motion.div
            initial="hidden" whileInView="visible" viewport={{ once: true }}
            variants={fadeUp} custom={2}
          >
            <Link to="/contact" style={{ textDecoration: 'none' }}>
              <motion.button
                whileHover={{ scale: 1.04, boxShadow: '0 0 35px rgba(201,168,130,0.35)' }}
                whileTap={{ scale: 0.97 }}
                style={{
                  display: 'inline-flex', alignItems: 'center', gap: '8px',
                  background: '#c9a882', color: '#0a0a0a',
                  border: 'none', padding: '14px 32px', borderRadius: '9px',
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
    </main>
  )
}
