import { useEffect, useRef, useState } from 'react'
import { Arrow, Divider, Flourish } from './Ornaments'
import { startFlight } from './flight'
import './Story.css'

function Timepiece({ progress, reduced }) {
  const canvas = useRef(null)
  useEffect(() => {
    const el = canvas.current
    if (reduced || !window.WebGL2RenderingContext) return
    let cancelled = false
    let dispose
    import('./hourglass').then(({ mountHourglass }) => {
      if (!cancelled) dispose = mountHourglass(el, progress)
    }).catch(() => { /* The engraved hourglass stays visible without WebGL. */ })
    return () => {
      cancelled = true
      dispose?.()
    }
  }, [progress, reduced])

  return (
    <div className="crest" aria-hidden="true">
      <span />
      <div className="timepiece">
        <svg viewBox="0 0 44 60" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M3 4h38M3 56h38M6 7h32M6 53h32M7 9v42m30-42v42M11 8c0 16 11 18 11 22s-11 6-11 22M33 8c0 16-11 18-11 22s11 6 11 22" />
          <path d="M14 50q8-14 16 0ZM16 18h12l-6 8Z" fill="currentColor" />
        </svg>
        <canvas ref={canvas} />
      </div>
      <span />
    </div>
  )
}

function Story() {
  const track = useRef(null)
  const progress = useRef(0)
  const [size] = useState(() => window.innerWidth > 760 ? 'wide' : 'small')
  const [motion] = useState(() => matchMedia('(prefers-reduced-motion: reduce)'))
  const [reduced, setReduced] = useState(motion.matches)

  useEffect(() => {
    const onChange = () => setReduced(motion.matches)
    motion.addEventListener('change', onChange)
    return () => motion.removeEventListener('change', onChange)
  }, [motion])
  useEffect(() => startFlight(track.current, size, progress, reduced), [size, reduced])

  return (
    <section ref={track} className="story" id="home" aria-labelledby="summit">
      <div id="about" className="about-anchor" />
      <div className="stage">
        <div className="scene" aria-hidden="true">
          <img className="flight" fetchPriority="high" src={'/flight/' + size + '/1.webp'} alt="" />
        </div>
        <div className="dust" aria-hidden="true">
          {Array.from({ length: 26 }, (_, i) => (
            <i key={i} style={{ left: (i * 37 % 100) + '%', top: (i * 61 % 98) + '%', animationDelay: -i * 1.3 + 's' }} />
          ))}
        </div>
        <div className="cover">
          <Timepiece progress={progress} reduced={reduced} />
          <p className="kicker">E-Cell NIT Hamirpur Presents</p>
          <h1 id="summit">
            <span className="name">E-Summit</span>
            <span className="year"><Flourish />2027<Flourish /></span>
          </h1>
          <p className="theme">Chronicles of Chance</p>
          <a className="cta" href="#events">Explore Events <Arrow /></a>
        </div>
        <article className="introduction" inert aria-labelledby="about-title">
          <p className="kicker">E-Cell · NIT Hamirpur</p>
          <h2 id="about-title">About E-Summit</h2>
          <Divider />
          <p>What makes a risk worth taking?</p>
          <p>E-Summit is the flagship entrepreneurship festival of E-Cell, NIT Hamirpur. Over three days, students pitch ideas, build prototypes and hear founders share the decisions that shaped their companies.</p>
          <a className="cta" href="#events">View Events <Arrow /></a>
        </article>
        <a className="scroll-hint" href="#about">
          Scroll to explore
          <svg width="28" height="26" viewBox="0 0 28 26" fill="none" aria-hidden="true">
            <path d="M1 6l13 10L27 6M6 15l8 7 8-7" stroke="currentColor" strokeWidth="1.45"/>
            <path fill="currentColor" d="M14 0l3 4-3 5-3-5Z"/>
          </svg>
        </a>
      </div>
    </section>
  )
}

export default Story
