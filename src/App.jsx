import { useEffect, useRef, useState } from 'react'
import Story from './Story'
import { Events, Speakers, Sponsors } from './Programme'
import { Arrow, AstrolabeRings, PocketWatchFace, RavenFeather, RavenMark } from './Ornaments'
import './App.css'

// Golden-spiral angles (clockwise from +X) placed inside the top-right quarter astrolabe
const chapters = [
  { id: 'home', label: 'Home', numeral: 'I', watchAngle: 0, arcAngle: 166, radius: 248 },
  { id: 'about', label: 'About', numeral: 'II', watchAngle: 60, arcAngle: 151, radius: 268 },
  { id: 'events', label: 'Events', numeral: 'III', watchAngle: 120, arcAngle: 136, radius: 288 },
  { id: 'speakers', label: 'Past Speakers', numeral: 'IV', watchAngle: 180, arcAngle: 122, radius: 312 },
  { id: 'sponsors', label: 'Past Sponsors', numeral: 'V', watchAngle: 240, arcAngle: 110, radius: 342 },
  { id: 'contact', label: 'Contact Us', numeral: 'VI', watchAngle: 300, arcAngle: 99, radius: 374 },
]

function Header() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')
  const [hovered, setHovered] = useState(null)

  const triggerRef = useRef(null)
  const needleRef = useRef(null)

  useEffect(() => {
    const targets = chapters.map(({ id }) => document.getElementById(id))
    let raf = 0

    function update() {
      raf = 0
      const scrollY = window.scrollY
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
      const progress = Math.min(1, Math.max(0, scrollY / maxScroll))
      if (needleRef.current) {
        needleRef.current.style.setProperty('--scroll-progress', progress.toFixed(4))
      }

      const atBottom = scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2
      const visible = targets.findLast(el => el && el.getBoundingClientRect().top < window.innerHeight * 0.38)
      setActive(atBottom ? 'contact' : visible?.id ?? 'home')
    }

    function onScroll() {
      if (!raf) raf = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      if (raf) cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  useEffect(() => {
    function onKey(event) {
      if (event.key === 'Escape' && open) {
        setOpen(false)
        triggerRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const activeChapter = chapters.find(c => c.id === active) ?? chapters[0]
  const pointedChapter = chapters.find(c => c.id === hovered) ?? activeChapter
  // Convert +X-clockwise angle (90=down, 180=left) to SVG hand rotation from straight-left/down
  const handRotation = pointedChapter.arcAngle
  const watchRotation = open ? (pointedChapter.arcAngle + 90) : pointedChapter.watchAngle

  function closeDial() {
    setOpen(false)
    setHovered(null)
  }

  return (
    <>
      <header className="folio-chrome" aria-label="Primary navigation">
        {/* Top-left: Hanging swallowtail royal bookmark ribbon */}
        <a className="bookmark-ribbon" href="#home" onClick={closeDial} aria-label="E-Cell, NIT Hamirpur home">
          <span className="bookmark-stitch" aria-hidden="true" />
          <img src="/ecell.webp" alt="" />
        </a>

        {/* Top-right: Live Roman Pocket-Watch chronometer trigger */}
        <div className="watch-cluster">
          <button
            ref={triggerRef}
            className={`watch-trigger${open ? ' is-open' : ''}`}
            aria-expanded={open}
            aria-controls="chronometer-dial"
            aria-label={open ? 'Close chronicle dial' : 'Open chronicle dial'}
            onClick={() => setOpen(v => !v)}
          >
            <span className="watch-tag" aria-hidden="true">
              <span className="watch-tag-num">{activeChapter.numeral}</span>
              <span className="watch-tag-sep" />
              <span className="watch-tag-text">{open ? 'Close' : 'Chronicle'}</span>
            </span>
            <PocketWatchFace angle={watchRotation} open={open} />
          </button>
        </div>

        {/* Right edge (desktop): Book-edge Obsidian Thumb-Index Spine */}
        <nav
          className={`chronometer-spine${open ? ' is-hidden' : ''}`}
          aria-label="Chapter quick jump"
        >
          <span className="spine-wire" aria-hidden="true">
            <span ref={needleRef} className="spine-needle"><i /></span>
          </span>
          <ul>
            {chapters.map(({ id, label, numeral }) => (
              <li key={id}>
                <a
                  href={'#' + id}
                  aria-current={active === id ? 'location' : undefined}
                  aria-label={label}
                  className="spine-tick"
                >
                  <span className="spine-slip" aria-hidden="true">{label}</span>
                  <span className="spine-num" aria-hidden="true">{numeral}</span>
                  <i className="spine-mark" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Backdrop scrim when dial is open */}
        <div
          className={`dial-scrim${open ? ' is-open' : ''}`}
          aria-hidden="true"
          onClick={closeDial}
        />

        {/* Unfolded Quarter-Circle Volvelle / Astrolabe Navigation Dial */}
        <nav
          id="chronometer-dial"
          className={`astrolabe-dial${open ? ' is-open' : ''}`}
          aria-label="Chronicle chapters"
          aria-hidden={!open}
          onMouseLeave={() => setHovered(null)}
        >
          {/* True circular parchment volvelle disc — razor-clean curved edge & shadow */}
          <div className="astrolabe-disc" aria-hidden="true" />
          <AstrolabeRings />

          {/* Live sweeping antique-brass pointer hand from pivot (496, 44) */}
          <div className="astrolabe-hand-wrap" aria-hidden="true">
            <div
              className="astrolabe-hand"
              style={{
                transform: `rotate(${handRotation}deg)`,
                width: `${pointedChapter.radius - 16}px`,
              }}
            >
              <span className="astrolabe-hand-shaft" />
              <span className="astrolabe-hand-nib" />
            </div>
          </div>

          <div className="astrolabe-emblem" aria-hidden="true">
            <RavenMark />
            <span>Chronicles of Chance</span>
          </div>

          <ul className="astrolabe-list">
            {chapters.map(({ id, label, numeral, arcAngle, radius }) => {
              const rad = (arcAngle * Math.PI) / 180
              const x = Math.cos(rad) * radius
              const y = Math.sin(rad) * radius
              const isContact = id === 'contact'
              return (
                <li
                  key={id}
                  className={isContact ? 'is-contact' : undefined}
                  style={{ '--node-x': `${x.toFixed(1)}px`, '--node-y': `${y.toFixed(1)}px` }}
                >
                  <a
                    href={'#' + id}
                    tabIndex={open ? 0 : -1}
                    aria-current={active === id ? 'location' : undefined}
                    className={`astrolabe-link${isContact ? ' is-seal' : ''}`}
                    onMouseEnter={() => setHovered(id)}
                    onFocus={() => setHovered(id)}
                    onBlur={() => setHovered(null)}
                    onClick={closeDial}
                  >
                    <RavenFeather className="astrolabe-feather" />
                    <span className="astrolabe-label">{label}</span>
                    {isContact && <Arrow />}
                    <span className="astrolabe-num">{numeral}</span>
                    <i className="astrolabe-jewel" aria-hidden="true" />
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>
      </header>
    </>
  )
}

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Story />
        <Events />
        <Speakers />
        <Sponsors />
      </main>
      <footer className="night" id="contact">
        <div>
          <img src="/ecell.webp" alt="E-Cell NITH" width="130" />
          <p>NIT Hamirpur<br />Himachal Pradesh, India 177005</p>
        </div>
        <div className="connect">
          <h2>Contact Us</h2>
          <a href="mailto:ecell@nith.ac.in">ecell@nith.ac.in</a>
          <a href="tel:+919555916393">+91 95559 16393</a>
        </div>
        <a className="back" href="#home">Back to top <Arrow direction="up" /></a>
      </footer>
    </>
  )
}
