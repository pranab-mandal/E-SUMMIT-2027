export function Arrow({ direction = 'right' }) {
  return (
    <svg width="30" height="18" viewBox="0 0 32 18" fill="none" className={'arrow ' + direction} aria-hidden="true">
      <path stroke="currentColor" strokeWidth="1.4" d="M1 9h29M22 2l8 7-8 7" />
    </svg>
  )
}

export function Flourish() {
  return (
    <svg className="flourish" viewBox="0 0 160 42" fill="currentColor" aria-hidden="true">
      <path d="M0 21l38-1 14-4-4 4h93v2H48l4 4-14-4Zm148-5 9 5-9 5-8-5Z"/>
      <g fill="none" stroke="currentColor" strokeWidth="1.25">
        <path d="M35 21C64 21 74 4 87 4c11 0 12 12 4 12-6 0-5-7-1-6M97 21c15-21 34-14 30-6-2 4-7 1-5-1M60 21c18 0 20 16 34 16 9 0 12-10 5-10-4 0-4 5-1 4"/>
        <path d="M83 21c19 0 24 12 37 12 7 0 11-4 17-4"/>
      </g>
      <path d="M54 20C73 10 72 14 82 11 77 18 71 17 54 20Zm56-2q11-8 9-2-2 2-9 2Zm-4 7q16 7 21 0-9 1-21 0ZM64 26c-14 4-14 0-19 0q8 8 19 0Z"/>
      <circle cx="136" cy="12" r="1.7"/><circle cx="71" cy="31" r="1.6"/>
    </svg>
  )
}

export function Divider() {
  return <span className="divider" aria-hidden="true"><Flourish /><i /><Flourish /></span>
}

export function RavenFeather({ className = '' }) {
  return (
    <svg
      className={className ? `raven-feather ${className}` : 'raven-feather'}
      viewBox="0 0 36 12"
      fill="none"
      aria-hidden="true"
    >
      <path
        fill="currentColor"
        d="M34.5 1.8c-4.2-.2-9.5.7-14 2.5-1.2.5-2.1 1.1-2.9 1.6l.6-1.4c-1.7.7-3.4 1.6-4.8 2.6-1 .7-2 1.2-3 1.7l.7-1.1C9.1 8.6 7.5 9.3 6 9.9c2.9-.3 5.9-.5 9.2-.7 1.1-.1 2.2-.3 3.2-.6l-.9-.4c2.4-.5 4.8-1 7.1-1.9l-1-.3c3.9-1.2 7.6-2.5 10.9-4.2Z"
      />
      <path
        stroke="currentColor"
        strokeWidth="0.95"
        strokeLinecap="round"
        d="M1.2 10.6C9.5 8.5 19.6 5.2 33.4 2.2"
      />
    </svg>
  )
}

export function RavenMark({ className = '' }) {
  return (
    <svg
      className={className ? `raven-mark ${className}` : 'raven-mark'}
      viewBox="0 0 28 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M18.6 4.2c1.2-.2 2.4.1 3.4.9l3.1 1.1c.2.1.2.3 0 .4l-2.6.9c-.4.9-.8 1.7-1.4 2.4.2 1.6-.4 3.4-1.6 4.9-1.2 1.4-2.8 2.5-4.7 3.2l-3.8 3.7c-.2.2-.5 0-.4-.2l.7-2.2-2.6 2.1c-.2.2-.5 0-.4-.3l1.1-2.6c.8-1.9 1.6-3.7 2.8-5.3.6-1.8 1.3-3.6 2.3-5.2.9-1.5 2-2.8 3.3-3.7.3-.2.5-.3.8-.4Z" />
      <path d="M1 19.5h26v.8H1z" opacity="0.5" />
    </svg>
  )
}

export function PocketWatchFace({ angle = 0, open = false }) {
  const ticks = Array.from({ length: 12 }, (_, i) => i * 30)
  return (
    <svg className="watch-svg" viewBox="0 0 72 78" fill="none" aria-hidden="true">
      {/* Winding bow & crown */}
      <circle cx="36" cy="8.5" r="5" stroke="#c8a463" strokeWidth="1.4" />
      <rect x="33" y="12.5" width="6" height="4.5" rx="1" fill="#a98545" />
      <rect x="31.5" y="16" width="9" height="2.6" rx="0.8" fill="#683a2f" />
      {/* Outer case & double antique-gold bezel */}
      <circle cx="36" cy="44" r="27" fill="#141f21" stroke="#c8a463" strokeWidth="1.5" />
      <circle cx="36" cy="44" r="23.2" stroke="#a98545" strokeWidth="0.8" opacity="0.78" />
      {/* 12 dial hour ticks */}
      {ticks.map((deg, idx) => (
        <line
          key={deg}
          x1="36"
          y1={idx % 3 === 0 ? 22.4 : 23.6}
          x2="36"
          y2={idx % 3 === 0 ? 27 : 25.8}
          stroke={idx % 3 === 0 ? '#e8d3a6' : '#a98545'}
          strokeWidth={idx % 3 === 0 ? '1.3' : '0.8'}
          opacity={idx % 3 === 0 ? '0.92' : '0.62'}
          transform={`rotate(${deg} 36 44)`}
        />
      ))}
      {/* Inner engraved chapter circle */}
      <circle cx="36" cy="44" r="14.2" stroke="#8d7754" strokeWidth="0.6" strokeDasharray="2 2.4" opacity="0.65" />
      {/* Live rotating brass clock hand */}
      <g
        className="watch-hand-group"
        style={{
          transformOrigin: '36px 44px',
          transform: `rotate(${angle}deg)`,
        }}
      >
        <path d="M36 49.5V27.8" stroke="#e8d3a6" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M36 25.5l2.2 4.6h-4.4Z" fill="#c8a463" />
        <circle cx="36" cy="50.5" r="1.7" fill="#683a2f" />
      </g>
      {/* Secondary fine minute hand that opens into a crisp X partner when open */}
      <g
        className="watch-hand-secondary"
        style={{
          transformOrigin: '36px 44px',
          transform: `rotate(${open ? 135 : angle * 1.45 - 60}deg)`,
        }}
      >
        <path d="M36 44V31.5" stroke={open ? '#c8a463' : '#8d7754'} strokeWidth="0.95" strokeLinecap="round" opacity={open ? 0.9 : 0.72} />
      </g>
      {/* Center brass pin / ruby cap */}
      <circle cx="36" cy="44" r="2.8" fill="#683a2f" stroke="#e8d3a6" strokeWidth="1" />
    </svg>
  )
}

export function AstrolabeRings() {
  const outerTicks = Array.from({ length: 32 }, (_, i) => 92 + i * 2.75)
  return (
    <svg className="astrolabe-rings" viewBox="0 0 560 560" fill="none" aria-hidden="true">
      {/* Concentric engraved brass rings centered on pivot (516, 44) */}
      <circle cx="516" cy="44" r="478" stroke="#a98545" strokeWidth="1.6" />
      <circle cx="516" cy="44" r="468" stroke="#8d7754" strokeWidth="0.85" opacity="0.68" />
      <circle cx="516" cy="44" r="410" stroke="#8d7754" strokeWidth="0.7" strokeDasharray="3 5" opacity="0.45" />
      <circle cx="516" cy="44" r="300" stroke="#a98545" strokeWidth="0.7" opacity="0.42" />
      <circle cx="516" cy="44" r="172" stroke="#8d7754" strokeWidth="0.7" strokeDasharray="2 4" opacity="0.48" />
      <circle cx="516" cy="44" r="96" stroke="#a98545" strokeWidth="0.85" opacity="0.55" />

      {/* Outer degree hash marks along the astrolabe arc */}
      {outerTicks.map((deg, idx) => {
        const rad = (deg * Math.PI) / 180
        const r1 = idx % 4 === 0 ? 454 : 461
        const r2 = 468
        return (
          <line
            key={deg}
            x1={516 + Math.cos(rad) * r1}
            y1={44 + Math.sin(rad) * r1}
            x2={516 + Math.cos(rad) * r2}
            y2={44 + Math.sin(rad) * r2}
            stroke={idx % 4 === 0 ? '#683a2f' : '#8d7754'}
            strokeWidth={idx % 4 === 0 ? '1.3' : '0.8'}
            opacity={idx % 4 === 0 ? '0.82' : '0.52'}
          />
        )
      })}

      {/* Faint radial compass rays */}
      {[100, 118, 136, 154, 172].map(deg => {
        const rad = (deg * Math.PI) / 180
        return (
          <line
            key={deg}
            x1={516 + Math.cos(rad) * 96}
            y1={44 + Math.sin(rad) * 96}
            x2={516 + Math.cos(rad) * 458}
            y2={44 + Math.sin(rad) * 458}
            stroke="#8d7754"
            strokeWidth="0.5"
            opacity="0.2"
          />
        )
      })}
    </svg>
  )
}
