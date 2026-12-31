import { useRef, useState } from 'react'
import { Arrow, Divider } from './Ornaments'
import './Programme.css'

const programme = [
  [
    ['Inauguration', 'Join E-Cell NIT Hamirpur for the opening of E-Summit 2027 and a first look at the three days ahead.'],
    ['Bull’s Clash', 'Trade in a simulated stock market. Read the signals and decide which risks are worth taking as prices move.'],
    ['Logic Frost', 'Race the clock to solve a series of programming challenges. Every solution has to stand up to testing.'],
    ['The Talk Show', 'Hear a founder walk through the decisions, setbacks and turning points behind a venture.'],
  ],
  [
    ['Black Ice Brief', 'A business crisis has just broken. Weigh the consequences and put together a plan to earn back public trust.'],
    ['Venturo', 'Pitch your business plan to a panel. Explain the problem, who needs your solution and how the venture can grow.'],
    ['Glacial Games', 'Face other players in a competitive gaming tournament where quick decisions can turn a match.'],
    ['Panel Discussion', 'Join industry leaders for a conversation about how changing markets and technology shape new businesses.'],
  ],
  [
    ['IPL Auction', 'Build a cricket squad on a fixed budget. Bid against rival teams and decide when to walk away.'],
    ['Creator’s Summit', 'Meet digital creators and explore how they tell stories, build an audience and turn their work into a business.'],
    ['ProtoForze', 'Put an idea to the test by building a working prototype and demonstrating how it solves a real problem.'],
    ['Closing Ceremony', 'Come together for the final gathering of E-Summit 2027 and celebrate three days of ideas, competition and collaboration.'],
  ],
]

const speakers = [
  ['Utkarsh Nayak', 'Co-founder & CEO, Alchemyst AI'],
  ['Anurag Mishra', 'Founder & CEO, CipherSchools'],
  ['Dushyant Gandotra', 'CMO & Managing Director, Macobs Tech Ltd.'],
  ['Prithwijit Dey', 'COO, Alchemyst AI'],
  ['Vitasta Kaul', 'CMO, Hoopr'],
  ['Muskan Katoch', 'Actor, anchor & voice artist'],
  ['Anuj Paul', 'Founder & CEO, MyFundbox Financial Services'],
  ['Vivek Bhatia', 'IAS officer'],
  ['Rutwiz Dasadiya', 'Founder, Booz Mobility'],
  ['Gaurav Gupta', 'Associate Head, Tata STRIVE'],
  ['Dr. Shikha Dhawan', 'Strategic consulting'],
  ['Dr. Girish Sapra', 'Founder & CEO, Green Brigade Ltd.'],
  ['Dr. Rahul Dhiman', 'Visiting faculty, University of Madrid'],
  ['Dr. Tushar Bhatnagar', 'Co-founder & CTO, vidBoard.ai'],
]

const sponsors = [
  ['alchemyst', 'Alchemyst AI'], ['cipherschools', 'CipherSchools'],
  ['myfundbox', 'MyFundbox'], ['hoopr', 'Hoopr'], ['macobs', 'Macobs Technologies'],
  ['unstop', 'Unstop'], ['top-one-percent', 'Top One Percent'], ['oculosense', 'Oculosense'],
  ['sjvn', 'SJVN'], ['stock-bull', 'Bull mascot'], ['alchemy', 'Alchemy'], ['stockgro', 'StockGro'],
  ['devfolio', 'Devfolio'], ['dominos', 'Domino’s'], ['abhibus', 'AbhiBus'],
  ['aspire', 'Aspire IIT & Medical'], ['pvr', 'PVR'], ['makemytrip', 'MakeMyTrip'],
]

export function Events() {
  const [day, setDay] = useState(0)
  return (
    <section className="programme night" id="events" aria-labelledby="events-title">
      <div className="programme-inner">
        <div>
          <p className="kicker">E-Summit 2027</p>
          <h2 id="events-title">Events</h2>
          <div className="days" role="group" aria-label="Choose a day">
            {programme.map((_, i) => (
              <button key={i} aria-pressed={day === i} onClick={() => setDay(i)}>Day {i + 1}</button>
            ))}
          </div>
        </div>
        <div className="schedule" key={day}>
          {programme[day].map(([name, description], index) => (
            <details key={name} name="event">
              <summary><span>0{index + 1}</span>{name}<i aria-hidden="true" /></summary>
              <p>{description}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Speakers() {
  const rail = useRef(null)
  const [ends, setEnds] = useState({ start: true, end: false })
  function move(direction) {
    const { clientWidth, children } = rail.current
    const step = children[1].offsetLeft - children[0].offsetLeft
    rail.current.scrollBy({ left: Math.round(clientWidth / step) * step * direction })
  }
  function checkPosition() {
    const { scrollLeft, scrollWidth, clientWidth } = rail.current
    setEnds({ start: scrollLeft < 2, end: scrollLeft + clientWidth >= scrollWidth - 2 })
  }
  return (
    <section className="speakers" id="speakers" aria-labelledby="speakers-title">
      <h2 id="speakers-title">Past Speakers</h2>
      <Divider />
      <ul ref={rail} onScroll={checkPosition} tabIndex="0" aria-label="Past speakers">
        {speakers.map(([name, role]) => {
          const file = name.replace('Dr. ', '').toLowerCase().replaceAll(' ', '-')
          return (
            <li key={name}>
              <img src={'/speakers/' + file + '.webp'} alt="" loading="lazy" />
              <h3>{name}</h3>
              <p>{role}</p>
            </li>
          )
        })}
      </ul>
      <div className="paging">
        <button aria-label="Previous speakers" disabled={ends.start} onClick={() => move(-1)}><Arrow direction="left" /></button>
        <button aria-label="Next speakers" disabled={ends.end} onClick={() => move(1)}><Arrow /></button>
      </div>
    </section>
  )
}

export function Sponsors() {
  return (
    <section className="sponsors" id="sponsors" aria-labelledby="sponsor-title">
      <h2 id="sponsor-title">Past Sponsors</h2>
      <Divider />
      <ul>
        {sponsors.map(([file, name]) => (
          <li key={file}><img src={'/sponsors/' + file + '.webp'} alt={name} loading="lazy" /></li>
        ))}
      </ul>
    </section>
  )
}
