import { useEffect, useRef, useState } from 'react'
import Story from './Story'
import { Events, Speakers, Sponsors } from './Programme'
import { Arrow } from './Ornaments'
import './App.css'

const sections = [
  ['home', 'Home'],
  ['about', 'About'],
  ['events', 'Events'],
  ['speakers', 'Past Speakers'],
  ['sponsors', 'Past Sponsors'],
  ['contact', 'Contact Us'],
]

function Header() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')
  const menu = useRef(null)

  useEffect(() => {
    const targets = sections.map(([id]) => document.getElementById(id))
    function highlight() {
      const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2
      const visible = targets.findLast(el => el.getBoundingClientRect().top < window.innerHeight * 0.36)
      setActive(atBottom ? 'contact' : visible?.id ?? 'home')
    }
    highlight()
    window.addEventListener('scroll', highlight, { passive: true })
    window.addEventListener('resize', highlight)
    return () => {
      window.removeEventListener('scroll', highlight)
      window.removeEventListener('resize', highlight)
    }
  }, [])

  return (
    <header className="masthead" onKeyDown={event => {
      if (event.key === 'Escape' && open) {
        setOpen(false)
        menu.current.focus()
      }
    }} onBlur={event => {
      if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false)
    }}>
      <a className="brand" href="#home" onClick={() => setOpen(false)}>
        <img src="/ecell.webp" alt="E-Cell, NIT Hamirpur home" />
      </a>
      <button ref={menu} className="menu" aria-expanded={open} aria-controls="navigation"
        aria-label={open ? 'Close navigation' : 'Open navigation'} onClick={() => setOpen(!open)}>
        <span /><span /><span />
      </button>
      <nav id="navigation" className={open ? 'open' : ''} aria-label="Main">
        {sections.map(([id, name]) => (
          <a key={id} href={'#' + id} aria-current={active === id ? 'location' : undefined}
            className={id === 'contact' ? 'contact-link' : 'nav-link'} onClick={() => setOpen(false)}>
            {name}{id === 'contact' && <Arrow />}
          </a>
        ))}
      </nav>
    </header>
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
