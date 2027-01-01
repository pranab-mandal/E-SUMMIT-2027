const FRAME_COUNT = 48
const clamp = value => Math.min(1, Math.max(0, value))
const smooth = (a, b, x) => {
  const t = clamp((x - a) / (b - a))
  return t * t * (3 - 2 * t)
}

// Keep the first and last images available even on a direct link to About.
// Decode in small batches and use the nearest ready image during a fast scroll.
function loadFrames(image, size, reduced) {
  const frames = new Map([[1, '/flight/' + size + '/1.webp']])
  const queue = [FRAME_COUNT]
  if (!reduced) {
    for (let n = 2; n < FRAME_COUNT; n++) queue.push(n)
  }
  let wanted = 1
  let visible = 0
  let stopped = false
  function show(n) {
    wanted = n
    if (visible === n) return
    let best = visible || 1
    if (frames.has(n)) best = n
    else for (const id of frames.keys()) {
      if (Math.abs(id - n) < Math.abs(best - n)) best = id
    }
    if (best !== visible) {
      visible = best
      image.src = frames.get(best)
    }
  }

  async function load() {
    while (!stopped && queue.length) {
      const n = queue.shift()
      const frame = new Image()
      frame.src = '/flight/' + size + '/' + n + '.webp'
      try {
        await frame.decode()
        if (stopped) return
        frames.set(n, frame.src)
        show(wanted)
      } catch {
        // Keep the current image if a request is interrupted.
      }
    }
  }
  const start = requestAnimationFrame(() => {
    for (let i = 0; i < 3; i++) load()
  })
  return {
    show,
    stop() {
      stopped = true
      cancelAnimationFrame(start)
    },
  }
}

export function startFlight(track, size, progress, reduced) {
  const stage = track.querySelector('.stage')
  const image = track.querySelector('.flight')
  const cover = track.querySelector('.cover')
  const intro = track.querySelector('.introduction')
  const hint = track.querySelector('.scroll-hint')
  const anchor = track.querySelector('.about-anchor')
  const frames = loadFrames(image, size, reduced)
  let target = 0
  let request = 0
  let lastFrameTime = 0
  let distance = 1
  let start = 0
  let stacked = false

  function draw(time) {
    request = 0
    const elapsed = Math.min(time - lastFrameTime, 60)
    lastFrameTime = time
    const delta = target - progress.current
    const p = reduced || Math.abs(delta) < 0.001
      ? target
      : progress.current + delta * (1 - Math.exp(-elapsed / 68))
    progress.current = p

    // Map background raven flight gently across the scroll while letting the exploded hourglass own p: 0.14..0.52
    const flightP = smooth(0.28, 0.94, p)
    frames.show(1 + Math.round(flightP * (FRAME_COUNT - 1)))

    // Cinematic choreography variables consumed by Story.css
    const heroFade = smooth(0.03, 0.22, p)                  // Header copy & CTA recede as camera dollies in
    const typeZoom = smooth(0.0, 0.42, p)                   // Giant E-SUMMIT breathes deeper into blur
    const zoom = smooth(0.0, 0.34, p)                       // Background lens push-in
    const exploded = smooth(0.16, 0.32, p) * (1 - smooth(0.45, 0.56, p)) // Callouts visible during exploded view
    const focusBack = smooth(0.50, 0.72, p)                 // Pull DOF focus back onto the raven & About
    const bgBlur = reduced ? 0 : (1 - focusBack) * (4.5 + zoom * 2.5)
    const entering = stacked ? smooth(0.68, 0.88, p) : smooth(0.70, 0.92, p)

    stage.style.setProperty('--hero-fade', heroFade.toFixed(4))
    stage.style.setProperty('--type-zoom', typeZoom.toFixed(4))
    stage.style.setProperty('--cam-zoom', zoom.toFixed(4))
    stage.style.setProperty('--exploded', exploded.toFixed(4))
    stage.style.setProperty('--bg-blur', bgBlur.toFixed(2) + 'px')
    stage.style.setProperty('--focus-back', focusBack.toFixed(4))
    stage.style.setProperty('--entering', entering.toFixed(4))
    stage.style.setProperty('--position', (flightP * 100).toFixed(2) + '%')

    if (cover) cover.inert = heroFade > 0.85
    if (intro) intro.inert = entering < 0.15
    if (hint) hint.inert = heroFade > 0.5
    if (p !== target) request = requestAnimationFrame(draw)
  }

  function scroll() {
    const fraction = clamp((window.scrollY - start) / distance)
    const next = reduced ? Math.round(fraction) : fraction
    if (target === next) return
    target = next
    if (!request) request = requestAnimationFrame(draw)
  }

  function measure() {
    stacked = stage.clientWidth / stage.clientHeight < 1.12
    start = track.getBoundingClientRect().top + window.scrollY - parseFloat(getComputedStyle(stage).top)
    distance = anchor.offsetTop
    scroll()
    if (!request) request = requestAnimationFrame(draw)
  }

  function look(event) {
    if (reduced || event.pointerType !== 'mouse') return
    stage.style.setProperty('--look-x', (event.clientX / window.innerWidth - 0.5).toFixed(4))
    stage.style.setProperty('--look-y', (event.clientY / window.innerHeight - 0.5).toFixed(4))
  }

  measure()
  window.addEventListener('resize', measure)
  window.addEventListener('scroll', scroll, { passive: true })
  stage.addEventListener('pointermove', look)
  return () => {
    frames.stop()
    cancelAnimationFrame(request)
    window.removeEventListener('resize', measure)
    window.removeEventListener('scroll', scroll)
    stage.removeEventListener('pointermove', look)
  }
}
