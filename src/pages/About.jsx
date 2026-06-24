import { motion } from 'framer-motion'
import { FiArrowRight } from 'react-icons/fi'
import { Link } from 'react-router-dom'

const skills = [
  'React', 'Next.js', 'TypeScript', 'Node.js', 'GraphQL',
  'Flutter', 'React Native', 'PostgreSQL', 'MongoDB', 'Redis',
  'AWS', 'Docker', 'Firebase', 'Figma', 'Tailwind CSS',
]

const experience = [
  {
    role: 'Senior Full-Stack Developer',
    company: 'Freelance / Self-Employed',
    period: '2022 – Present',
    desc: 'Delivering end-to-end web and mobile solutions for clients across fintech, healthcare, and e-commerce.',
  },
  {
    role: 'Mobile App Developer',
    company: 'Tech Startup',
    period: '2020 – 2022',
    desc: 'Built cross-platform mobile apps with React Native. Reduced load times by 40% through performance optimization.',
  },
  {
    role: 'Frontend Developer',
    company: 'Digital Agency',
    period: '2019 – 2020',
    desc: 'Developed responsive web applications and collaborated closely with design teams to deliver pixel-perfect UIs.',
  },
  {
    role: 'Junior Developer',
    company: 'Software Firm',
    period: '2016 – 2019',
    desc: 'Contributed to full-stack web applications, gaining deep experience in both client and server-side technologies.',
  },
]

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.8, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] },
  }),
}

export default function About() {
  return (
    <main style={{ paddingTop: '72px', background: '#0a0a0a' }}>

      {/* ── HERO ─────────────────────────────────────────────────────────────── */}
      <section style={{
        padding: '7rem 2rem 6rem',
        maxWidth: '1240px', margin: '0 auto',
        position: 'relative', overflow: 'hidden',
      }}>
        {/* Glow */}
        <div style={{
          position: 'absolute', top: 0, right: '10%',
          width: '500px', height: '500px',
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
        >About</motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          style={{
            fontFamily: 'Playfair Display, serif',
            fontSize: 'clamp(2.8rem, 6vw, 6rem)',
            fontWeight: '700', color: '#f0ece6',
            lineHeight: 1.05, letterSpacing: '-2px',
            maxWidth: '800px', marginBottom: '2.5rem',
          }}
        >
          The Story<br />
          <span style={{ fontStyle: 'italic', color: '#c9a882' }}>Behind the Work</span>
        </motion.h1>

        {/* Two-col layout */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '5rem', alignItems: 'start',
          paddingTop: '2rem',
          borderTop: '1px solid rgba(255,255,255,0.06)',
        }}>
          {/* Left — visual + key facts */}
          <motion.div
            initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Avatar card */}
            <div style={{
              width: '100%', aspectRatio: '4/5',
              background: 'linear-gradient(160deg, #1a1410 0%, #0f0a08 100%)',
              border: '1px solid rgba(255,255,255,0.06)',
              borderRadius: '20px',
              display: 'flex', flexDirection: 'column',
              alignItems: 'center', justifyContent: 'center',
              position: 'relative', overflow: 'hidden',
              marginBottom: '2rem',
              maxWidth: '360px',
            }}>
              {/* Ambient glow */}
              <div style={{
                position: 'absolute', top: '20%', left: '50%',
                transform: 'translateX(-50%)',
                width: '200px', height: '200px',
                background: 'radial-gradient(ellipse, rgba(201,168,130,0.15) 0%, transparent 70%)',
                filter: 'blur(30px)', pointerEvents: 'none',
              }} />
              {/* Initials */}
              <div style={{
                width: '100px', height: '100px',
                background: 'linear-gradient(135deg, #c9a882, #a07850)',
                borderRadius: '50%',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontFamily: 'Playfair Display, serif',
                fontSize: '2rem', fontWeight: '700', color: '#0a0a0a',
                position: 'relative', zIndex: 1,
                marginBottom: '1.5rem',
              }}>YR</div>
              <div style={{
                fontFamily: 'Playfair Display, serif',
                fontSize: '1.3rem', fontWeight: '600', color: '#f0ece6',
                position: 'relative', zIndex: 1,
              }}>Yaswanth Raja</div>
              <div style={{
                color: '#c9a882', fontSize: '12px',
                fontFamily: 'Space Grotesk, sans-serif', letterSpacing: '1px',
                position: 'relative', zIndex: 1, marginTop: '4px',
              }}>Full-Stack Developer</div>

              {/* Bottom stats */}
              <div style={{
                position: 'absolute', bottom: 0, left: 0, right: 0,
                display: 'flex',
                borderTop: '1px solid rgba(255,255,255,0.06)',
              }}>
                {[{ val: '10+', label: 'Years' }, { val: '50+', label: 'Projects' }, { val: '30+', label: 'Clients' }].map((s, i) => (
                  <div key={s.label} style={{
                    flex: 1, textAlign: 'center',
                    padding: '1rem 0.5rem',
                    borderRight: i < 2 ? '1px solid rgba(255,255,255,0.06)' : 'none',
                  }}>
                    <div style={{
                      fontFamily: 'Playfair Display, serif',
                      fontSize: '1.2rem', fontWeight: '700', color: '#c9a882',
                    }}>{s.val}</div>
                    <div style={{
                      fontSize: '10px', color: 'rgba(240,236,230,0.3)',
                      fontFamily: 'Space Grotesk, sans-serif',
                      letterSpacing: '0.5px', textTransform: 'uppercase',
                    }}>{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right — bio */}
          <motion.div
            initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
          >
            <p style={{
              fontFamily: 'Playfair Display, serif',
              fontSize: 'clamp(1.1rem, 2vw, 1.35rem)',
              fontStyle: 'italic', color: 'rgba(240,236,230,0.75)',
              lineHeight: 1.8, marginBottom: '2rem',
            }}>
              "I believe the best digital products are those that feel inevitable — where every interaction is so natural it disappears into the background."
            </p>

            <p style={{
              color: 'rgba(240,236,230,0.5)', lineHeight: '1.9',
              marginBottom: '1.2rem', fontSize: '15px',
              fontFamily: 'Inter, sans-serif',
            }}>
              With over 10 years in the industry, I've had the privilege of building products
              used by hundreds of thousands of people — from early-stage startup MVPs to
              enterprise-scale platforms serving global audiences.
            </p>
            <p style={{
              color: 'rgba(240,236,230,0.5)', lineHeight: '1.9',
              marginBottom: '2.5rem', fontSize: '15px',
              fontFamily: 'Inter, sans-serif',
            }}>
              My work spans the full stack: performant React and Next.js frontends,
              Node.js and GraphQL backends, cross-platform Flutter apps, and cloud
              infrastructure on AWS. I care deeply about code quality, user experience,
              and shipping things that actually work.
            </p>

            <Link to="/contact" style={{ textDecoration: 'none' }}>
              <motion.button
                whileHover={{ scale: 1.03, boxShadow: '0 0 25px rgba(201,168,130,0.25)' }}
                whileTap={{ scale: 0.97 }}
                style={{
                  display: 'inline-flex', alignItems: 'center', gap: '8px',
                  background: '#c9a882', color: '#0a0a0a',
                  border: 'none', padding: '12px 24px', borderRadius: '9px',
                  fontSize: '13px', fontWeight: '700', cursor: 'pointer',
                  fontFamily: 'Space Grotesk, sans-serif',
                }}
              >
                Let's Work Together <FiArrowRight size={14} />
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ── SKILLS ───────────────────────────────────────────────────────────── */}
      <section style={{
        padding: '7rem 2rem',
        borderTop: '1px solid rgba(255,255,255,0.05)',
        background: '#0f0f0f',
      }}>
        <div style={{ maxWidth: '1240px', margin: '0 auto' }}>
          <motion.div
            initial="hidden" whileInView="visible" viewport={{ once: true }}
            variants={fadeUp}
            style={{ marginBottom: '4rem' }}
          >
            <p style={{
              color: '#c9a882', fontSize: '11px', letterSpacing: '3px',
              fontFamily: 'Space Grotesk, sans-serif', fontWeight: '600',
              textTransform: 'uppercase', marginBottom: '1.2rem',
            }}>Expertise</p>
            <h2 style={{
              fontFamily: 'Playfair Display, serif',
              fontSize: 'clamp(2rem, 4vw, 3.5rem)',
              fontWeight: '700', color: '#f0ece6',
              lineHeight: 1.1, letterSpacing: '-1.5px',
            }}>Skills & Technologies</h2>
          </motion.div>

          <motion.div
            initial="hidden" whileInView="visible" viewport={{ once: true }}
            variants={fadeUp} custom={1}
            style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}
          >
            {skills.map((skill, i) => (
              <motion.span
                key={skill}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.04 }}
                viewport={{ once: true }}
                whileHover={{ borderColor: 'rgba(201,168,130,0.4)', color: '#c9a882' }}
                style={{
                  padding: '9px 18px',
                  background: '#181818',
                  border: '1px solid rgba(255,255,255,0.07)',
                  borderRadius: '8px',
                  color: 'rgba(240,236,230,0.55)',
                  fontSize: '13px', fontWeight: '500',
                  fontFamily: 'Space Grotesk, sans-serif',
                  cursor: 'default', transition: 'all 0.2s ease',
                }}
              >{skill}</motion.span>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── EXPERIENCE ───────────────────────────────────────────────────────── */}
      <section style={{ padding: '7rem 2rem', maxWidth: '1240px', margin: '0 auto' }}>
        <motion.div
          initial="hidden" whileInView="visible" viewport={{ once: true }}
          variants={fadeUp}
          style={{ marginBottom: '4rem' }}
        >
          <p style={{
            color: '#c9a882', fontSize: '11px', letterSpacing: '3px',
            fontFamily: 'Space Grotesk, sans-serif', fontWeight: '600',
            textTransform: 'uppercase', marginBottom: '1.2rem',
          }}>Career</p>
          <h2 style={{
            fontFamily: 'Playfair Display, serif',
            fontSize: 'clamp(2rem, 4vw, 3.5rem)',
            fontWeight: '700', color: '#f0ece6',
            lineHeight: 1.1, letterSpacing: '-1.5px',
          }}>Experience</h2>
        </motion.div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {experience.map((exp, i) => (
            <motion.div
              key={i}
              initial="hidden" whileInView="visible" viewport={{ once: true }}
              variants={fadeUp} custom={i}
              style={{
                display: 'grid',
                gridTemplateColumns: 'clamp(100px, 20%, 200px) 1fr',
                gap: '2rem', padding: '2.5rem 0',
                borderBottom: i < experience.length - 1
                  ? '1px solid rgba(255,255,255,0.05)'
                  : 'none',
              }}
            >
              {/* Left — period */}
              <div>
                <span style={{
                  color: 'rgba(240,236,230,0.25)', fontSize: '12px',
                  fontFamily: 'Space Grotesk, sans-serif', letterSpacing: '0.5px',
                }}>{exp.period}</span>
              </div>
              {/* Right — content */}
              <div>
                <h3 style={{
                  fontFamily: 'Playfair Display, serif',
                  fontSize: '1.25rem', fontWeight: '600', color: '#f0ece6',
                  marginBottom: '4px',
                }}>{exp.role}</h3>
                <div style={{
                  color: '#c9a882', fontSize: '12px',
                  fontFamily: 'Space Grotesk, sans-serif',
                  letterSpacing: '0.5px', marginBottom: '10px',
                }}>{exp.company}</div>
                <p style={{
                  color: 'rgba(240,236,230,0.4)', fontSize: '14px',
                  fontFamily: 'Inter, sans-serif', lineHeight: '1.7',
                }}>{exp.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </main>
  )
}
