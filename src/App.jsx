import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import portfolio from './assets/portfolio.jpg'
import github from './assets/github.jpg'
import linkedin from './assets/linkedin.jpg'

const PROFILES = [
  { title: 'Portfolio', note: 'Projects and how I work', handle: 'shahriyarrahmansimoon.netlify.app', url: 'https://shahriyarrahmansimoon.netlify.app/', img: portfolio, color: '#f6b73c' },
  { title: 'GitHub', note: 'Source code and repositories', handle: 'github.com/Shahriyarrrrr', url: 'https://github.com/Shahriyarrrrr', img: github, color: '#b69cf5' },
  { title: 'LinkedIn', note: 'Experience and how to connect', handle: 'linkedin.com/in/shahriyar101', url: 'https://www.linkedin.com/in/shahriyar101', img: linkedin, color: '#6aa7ff' },
]
const ease = [0.76, 0, 0.24, 1]

function Words({ text, delay, reduce }) {
  return text.split(' ').map((w, i) => (
    <span className="mask" key={i}>
      <motion.span
        style={{ display: 'inline-block' }}
        initial={reduce ? false : { y: '110%' }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease, delay: delay + i * 0.09 }}
      >{w}&nbsp;</motion.span>
    </span>
  ))
}

export default function App() {
  const reduce = useReducedMotion()
  const [curtain, setCurtain] = useState(!reduce)
  const [wipe, setWipe] = useState(null)

  useEffect(() => {
    const back = (e) => { if (e.persisted) setWipe(null) }
    window.addEventListener('pageshow', back)
    return () => window.removeEventListener('pageshow', back)
  }, [])

  const open = (e, p) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return
    e.preventDefault()
    setWipe({ x: e.clientX || window.innerWidth / 2, y: e.clientY || window.innerHeight / 2, p })
    setTimeout(() => { window.location.href = p.url }, reduce ? 0 : 700)
  }

  return (
    <>
      {curtain && (
        <>
          <motion.div className="curtain top" initial={{ scaleY: 1 }} animate={{ scaleY: 0 }} transition={{ duration: 0.9, ease, delay: 0.25 }} onAnimationComplete={() => setCurtain(false)} />
          <motion.div className="curtain bottom" initial={{ scaleY: 1 }} animate={{ scaleY: 0 }} transition={{ duration: 0.9, ease, delay: 0.25 }} />
        </>
      )}

      <main className="page">
        <header>
          <h1><Words text="Shahriyar Rahman" delay={0.9} reduce={reduce} /></h1>
          <motion.p className="role" initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5, duration: 0.6 }}>
            AI Engineer in Dhaka, Bangladesh. Choose a profile to open it.
          </motion.p>
        </header>

        <section className="cards" aria-label="Profiles">
          {PROFILES.map((p, i) => (
            <motion.a
              key={p.title}
              href={p.url}
              onClick={(e) => open(e, p)}
              className="card"
              style={{ '--c': p.color }}
              initial={reduce ? false : { clipPath: 'inset(100% 0 0 0)', y: 40 }}
              animate={{ clipPath: 'inset(-20px -20px -20px -20px)', y: 0 }}
              transition={{ duration: 0.8, ease, delay: 1.3 + i * 0.16 }}
              whileHover={reduce ? undefined : { y: -6 }}
              whileTap={reduce ? undefined : { scale: 0.98 }}
            >
              <div className="shot">
                <img src={p.img} alt={`${p.title} preview`} />
                {!reduce && <motion.i className="scan" style={{ background: p.color }} initial={{ top: '-4%' }} animate={{ top: '104%' }} transition={{ duration: 0.9, ease: 'easeInOut', delay: 1.9 + i * 0.16 }} />}
              </div>
              <div className="meta">
                <div className="row">
                  <h2>{p.title}</h2>
                  <span className="go">Open</span>
                </div>
                <p>{p.note}</p>
                <small>{p.handle}</small>
              </div>
            </motion.a>
          ))}
        </section>
      </main>

      {wipe && (
        <motion.div
          className="wipe"
          style={{ background: wipe.p.color }}
          initial={{ clipPath: `circle(0px at ${wipe.x}px ${wipe.y}px)` }}
          animate={{ clipPath: `circle(170vmax at ${wipe.x}px ${wipe.y}px)` }}
          transition={{ duration: reduce ? 0 : 0.65, ease }}
        >
          <motion.span initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}>Opening {wipe.p.title}</motion.span>
        </motion.div>
      )}
    </>
  )
}
