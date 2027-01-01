import { useEffect, useRef, useState } from 'react'
import { Arrow, Divider, Flourish } from './Ornaments'
import { startFlight } from './flight'
import './Story.css'

const callouts = [
  ['is-top-right', 'I', 'Crown Bezel', 'Turned antique brass'],
  ['is-mid-left', 'II', 'Glass Vessel', 'Hand-blown double chamber'],
  ['is-mid-right', 'III', 'Bronze Pillars', 'Radial tension frame'],
  ['is-low-left', 'IV', 'Sand Core', 'Suspended ember grain'],
  ['is-low-right', 'V', 'Base Plinth', 'Counter-weighted seal'],
]

function HeroHourglass({ progress, reduced }) {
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
    <div className="hero-object" aria-hidden="true">
      <div className="hero-object-halo" />
      <svg className="hero-object-fallback" viewBox="0 0 44 60" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M3 4h38M3 56h38M6 7h32M6 53h32M7 9v42m30-42v42M11 8c0 16 11 18 11 22s-11 6-11 22M33 8c0 16-11 18-11 22s11 6 11 22" />
        <path d="M14 50q8-14 16 0ZM16 18h12l-6 8Z" fill="currentColor" />
      </svg>
      <canvas ref={canvas} />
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
        {/* Layer 1: Full-bleed low-key background scene (blurred by depth of field) */}
        <div className="scene" aria-hidden="true">
          <img className="flight" fetchPriority="high" src={'/flight/' + size + '/1.webp'} alt="" />
        </div>

        {/* Layer 2: Dramatic chiaroscuro lighting, key-light shaft & velvety vignette */}
        <div className="cinematic-light" aria-hidden="true" />
        <div className="vignette" aria-hidden="true" />

        {/* Layer 3: Monumental "Type in the Scene" behind the 3D Hourglass */}
        <div className="backdrop-type" aria-hidden="true">
          <span className="giant-title">E-SUMMIT</span>
        </div>

        {/* Layer 4: Foreground razor-sharp 3D Hourglass (in front of E-SUMMIT) */}
        <HeroHourglass progress={progress} reduced={reduced} />

        {/* Exploded-view horological callouts (visible only when the hourglass opens up) */}
        <div className="exploded-callouts" aria-hidden="true">
          <p className="exploded-heading">
            <span />
            Chronometer · Exploded Assembly
            <span />
          </p>
          {callouts.map(([pos, numeral, title, note]) => (
            <div key={numeral} className={`callout ${pos}`}>
              <i className="callout-dot" />
              <span className="callout-line" />
              <div className="callout-copy">
                <span className="callout-num">{numeral}</span>
                <strong>{title}</strong>
                <small>{note}</small>
              </div>
            </div>
          ))}
        </div>

        {/* Layer 5: Floating illuminated dust motes */}
        <div className="dust" aria-hidden="true">
          {Array.from({ length: 28 }, (_, i) => (
            <i
              key={i}
              style={{
                left: (i * 37 % 100) + '%',
                top: (i * 61 % 98) + '%',
                animationDelay: -i * 1.2 + 's',
              }}
            />
          ))}
        </div>

        {/* Layer 6: Accessible editorial hero typography & CTA */}
        <div className="cover">
          <p className="kicker">E-Cell NIT Hamirpur Presents</p>
          <h1 id="summit">
            <span className="sr-only">E-Summit </span>
            <span className="year"><Flourish />2027<Flourish /></span>
          </h1>
          <p className="theme">Chronicles of Chance</p>
          <a className="cta" href="#events">Explore Events <Arrow /></a>
        </div>

        {/* Revealed after hourglass reassembles & raven flies across */}
        <article className="introduction" inert aria-labelledby="about-title">
          <p className="kicker">E-Cell · NIT Hamirpur</p>
          <h2 id="about-title">About E-Summit</h2>
          <Divider />
          <p>What makes a risk worth taking?</p>
          <p>E-Summit is the flagship entrepreneurship festival of E-Cell, NIT Hamirpur. Over three days, students pitch ideas, build prototypes and hear founders share the decisions that shaped their companies.</p>
          <a className="cta" href="#events">View Events <Arrow /></a>
        </article>

        <a className="scroll-hint" href="#about">
          <span>Scroll to inspect</span>
          <svg width="26" height="24" viewBox="0 0 28 26" fill="none" aria-hidden="true">
            <path d="M1 6l13 10L27 6M6 15l8 7 8-7" stroke="currentColor" strokeWidth="1.45"/>
            <path fill="currentColor" d="M14 0l3 4-3 5-3-5Z"/>
          </svg>
        </a>
      </div>
    </section>
  )
}

export default Story
