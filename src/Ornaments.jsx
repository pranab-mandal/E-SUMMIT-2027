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
