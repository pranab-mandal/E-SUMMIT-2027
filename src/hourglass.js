import {
  ACESFilmicToneMapping, AmbientLight, ConeGeometry, CylinderGeometry,
  DirectionalLight, DoubleSide, Group, LatheGeometry, Mesh,
  MeshPhysicalMaterial, MeshStandardMaterial, PerspectiveCamera,
  PointLight, Scene, SplineCurve, TorusGeometry, Vector2, WebGLRenderer,
} from 'three'

const smoothstep = (edge0, edge1, x) => {
  const t = Math.min(1, Math.max(0, (x - edge0) / (edge1 - edge0)))
  return t * t * (3 - 2 * t)
}

const lerp = (a, b, t) => a + (b - a) * t

// High-craft, full-stage 3D hourglass with smooth blown glass, scroll-camera dolly, and bounded exploded view.
export function mountHourglass(canvas, progress) {
  const context = canvas.getContext('webgl2', { antialias: true, alpha: true, powerPreference: 'high-performance' })
  if (!context) return

  const renderer = new WebGLRenderer({ canvas, context, antialias: true, alpha: true })
  renderer.toneMapping = ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.28
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))

  const camera = new PerspectiveCamera(32, 1, 0.1, 50)
  camera.position.set(0, 0, 7.6)

  const scene = new Scene()
  const watch = new Group()
  watch.rotation.order = 'ZXY'
  scene.add(watch)

  // Low-key cinematic PBR materials
  const brass = new MeshStandardMaterial({
    color: 0xd9a85e,
    metalness: 0.9,
    roughness: 0.22,
  })
  const goldTrim = new MeshStandardMaterial({
    color: 0xf4ce8a,
    metalness: 0.94,
    roughness: 0.16,
  })
  const bronze = new MeshStandardMaterial({
    color: 0x3f291c,
    metalness: 0.78,
    roughness: 0.34,
  })
  const sand = new MeshStandardMaterial({
    color: 0xcf8036,
    metalness: 0.06,
    roughness: 0.86,
    emissive: 0x431f07,
    emissiveIntensity: 0.42,
  })
  const glass = new MeshPhysicalMaterial({
    color: 0xc8dedc,
    metalness: 0.04,
    roughness: 0.06,
    opacity: 0.30,
    transparent: true,
    side: DoubleSide,
    clearcoat: 1,
    clearcoatRoughness: 0.05,
    depthWrite: false,
    reflectivity: 0.92,
  })

  const parts = []
  function addPart(geometry, material, base = [0, 0, 0], explode = [0, 0, 0], opts = {}) {
    const mesh = new Mesh(geometry, material)
    mesh.position.set(base[0], base[1], base[2])
    if (opts.rx) mesh.rotation.x = opts.rx
    if (opts.rz) mesh.rotation.z = opts.rz
    watch.add(mesh)
    parts.push({
      mesh,
      base,
      explode,
      baseRx: opts.rx || 0,
      baseRy: opts.ry || 0,
      baseRz: opts.rz || 0,
      spinY: opts.spinY || 0,
      tiltX: opts.tiltX || 0,
      scaleY: opts.scaleY || null,
    })
    return mesh
  }

  // 1. Silky-smooth hand-blown glass vessel sampled along a SplineCurve (zero faceting!)
  const glassControl = [
    new Vector2(0.0, -0.98),
    new Vector2(0.28, -0.98),
    new Vector2(0.45, -0.89),
    new Vector2(0.50, -0.68),
    new Vector2(0.44, -0.47),
    new Vector2(0.18, -0.18),
    new Vector2(0.055, 0.0),
    new Vector2(0.18, 0.18),
    new Vector2(0.44, 0.47),
    new Vector2(0.50, 0.68),
    new Vector2(0.45, 0.89),
    new Vector2(0.28, 0.98),
    new Vector2(0.0, 0.98),
  ]
  const glassPoints = new SplineCurve(glassControl).getPoints(72)
  addPart(new LatheGeometry(glassPoints, 96), glass, [0, 0, 0], [0, 0, 0])

  // 2. Core sand assembly (gracefully hovers inside/slightly lifted without clipping past caps)
  addPart(new ConeGeometry(0.39, 0.50, 48), sand, [0, 0.36, 0], [0, 0.24, 0], { rz: Math.PI })
  addPart(new CylinderGeometry(0.39, 0.31, 0.18, 48), sand, [0, -0.84, 0], [0, -0.26, 0])
  addPart(new ConeGeometry(0.39, 0.22, 48), sand, [0, -0.64, 0], [0, -0.10, 0])
  addPart(new CylinderGeometry(0.014, 0.014, 0.72, 12), sand, [0, -0.21, 0], [0, 0.02, 0], { scaleY: [1, 1.28] })

  // 3. Top & bottom crown assemblies (all stay 100% inside viewport at peak explosion!)
  for (const sign of [-1, 1]) {
    addPart(
      new TorusGeometry(0.68, 0.024, 14, 72),
      goldTrim,
      [0, sign * 0.99, 0],
      [0, sign * 0.24, 0],
      { rx: Math.PI / 2, tiltX: sign * 0.03 }
    )
    addPart(
      new CylinderGeometry(0.75, 0.75, 0.13, 72),
      bronze,
      [0, sign * 1.06, 0],
      [0, sign * 0.42, 0],
      { spinY: sign * 0.2 }
    )
    addPart(
      new TorusGeometry(0.735, 0.054, 18, 72),
      brass,
      [0, sign * 1.1, 0],
      [0, sign * 0.58, 0],
      { rx: Math.PI / 2, tiltX: sign * -0.04 }
    )
    addPart(
      new CylinderGeometry(0.58, 0.63, 0.085, 72),
      goldTrim,
      [0, sign * 1.17, 0],
      [0, sign * 0.72, 0],
      { spinY: -sign * 0.3 }
    )
    addPart(
      new CylinderGeometry(0.28, 0.32, 0.042, 40),
      bronze,
      [0, sign * 1.225, 0],
      [0, sign * 0.86, 0]
    )
  }

  // 4. Three radial bronze pillars + 9 brass knurled collars fanning symmetrically around the vessel
  for (let i = 0; i < 3; i++) {
    const angle = (i * 2 * Math.PI) / 3 + Math.PI / 6
    const sin = Math.sin(angle)
    const cos = -Math.cos(angle)
    const x = sin * 0.62
    const z = cos * 0.62
    const radialOut = 0.72

    addPart(
      new CylinderGeometry(0.042, 0.042, 2.02, 20),
      bronze,
      [x, 0, z],
      [sin * radialOut, 0, cos * radialOut]
    )
    for (const y of [-0.84, 0, 0.84]) {
      const bandOut = y === 0 ? radialOut + 0.28 : radialOut + 0.14
      addPart(
        new CylinderGeometry(0.076, 0.076, 0.17, 22),
        brass,
        [x, y, z],
        [sin * bandOut, y * 0.18, cos * bandOut],
        { spinY: 0.35 }
      )
    }
  }

  // Low-key chiaroscuro studio lighting
  const key = new DirectionalLight(0xffd28c, 4.6)
  key.position.set(-4.2, 5.4, 5.5)
  const coolRim = new DirectionalLight(0x74b2c4, 3.1)
  coolRim.position.set(4.8, 1.4, -3.2)
  const backGlow = new DirectionalLight(0xffab5e, 2.2)
  backGlow.position.set(-1.5, -3.5, -4)
  const coreGlow = new PointLight(0xe5903c, 1.8, 5.5)
  coreGlow.position.set(0, 0, 0.6)
  scene.add(new AmbientLight(0x28353a, 1.0), key, coolRim, backGlow, coreGlow)

  let isPortrait = false
  function resize() {
    const rect = canvas.getBoundingClientRect()
    const w = Math.max(2, Math.round(rect.width))
    const h = Math.max(2, Math.round(rect.height))
    renderer.setSize(w, h, false)
    camera.aspect = w / h
    isPortrait = w / h < 0.85
    camera.updateProjectionMatrix()
  }
  resize()
  const resizeObserver = new ResizeObserver(resize)
  resizeObserver.observe(canvas)

  let frame = 0
  let last = -100
  function animate(time) {
    frame = requestAnimationFrame(animate)
    if (time - last < 16) return
    last = time

    const p = progress.current
    if (p > 0.72) {
      if (canvas.style.opacity !== '0') canvas.style.opacity = '0'
      return
    }

    // Scroll camera zooms close into the hourglass while keeping ALL exploded parts cleanly inside frame
    const zoomIn = smoothstep(0.0, 0.22, p)
    const open = smoothstep(0.12, 0.36, p)
    const close = smoothstep(0.46, 0.62, p)
    const explode = open * (1 - close)
    const pullBack = smoothstep(0.46, 0.68, p)

    const baseZ = isPortrait ? 9.6 : 8.35
    const closeZ = isPortrait ? 8.2 : 6.9
    const explodeZ = isPortrait ? 11.4 : 8.9
    const camZ = lerp(lerp(lerp(baseZ, closeZ, zoomIn), explodeZ, explode), baseZ + 1.6, pullBack)

    const lookX = parseFloat(canvas.closest('.stage')?.style.getPropertyValue('--look-x') || '0') || 0
    const lookY = parseFloat(canvas.closest('.stage')?.style.getPropertyValue('--look-y') || '0') || 0

    // Lift hourglass higher at landing so bottom plinth clears 2027 cleanly; center cleanly when exploded!
    const restLiftY = isPortrait ? 0.48 : 0.72
    watch.position.set(0, lerp(restLiftY, 0.02, zoomIn), 0)

    const baseScale = isPortrait ? 0.98 : 0.95
    watch.scale.setScalar(baseScale)

    camera.position.set(lookX * 0.55, -lookY * 0.35, camZ)
    camera.lookAt(0, watch.position.y * 0.22, 0)

    for (let i = 0; i < parts.length; i++) {
      const part = parts[i]
      part.mesh.position.set(
        part.base[0] + part.explode[0] * explode,
        part.base[1] + part.explode[1] * explode,
        part.base[2] + part.explode[2] * explode
      )
      part.mesh.rotation.set(
        part.baseRx + part.tiltX * explode,
        part.baseRy + part.spinY * explode,
        part.baseRz
      )
      if (part.scaleY) {
        part.mesh.scale.y = lerp(part.scaleY[0], part.scaleY[1], explode)
      }
    }

    const idleSpin = 0.2 * Math.sin(time * 0.00055)
    watch.rotation.set(
      0.16 + explode * 0.08 - lookY * 0.14,
      idleSpin + p * 2.2 + lookX * 0.3,
      explode * -0.05
    )

    coreGlow.intensity = 1.6 + explode * 2.6 + Math.sin(time * 0.0022) * 0.2

    renderer.render(scene, camera)
    const fadeOut = 1 - smoothstep(0.56, 0.69, p)
    canvas.style.opacity = String(fadeOut)
    if (canvas.previousElementSibling) {
      canvas.previousElementSibling.style.opacity = '0'
    }
  }

  const observer = new IntersectionObserver(([entry]) => {
    cancelAnimationFrame(frame)
    if (entry.isIntersecting) frame = requestAnimationFrame(animate)
  })
  observer.observe(canvas)

  return () => {
    observer.disconnect()
    resizeObserver.disconnect()
    cancelAnimationFrame(frame)
    canvas.style.opacity = ''
    if (canvas.previousElementSibling) canvas.previousElementSibling.style.opacity = ''
    parts.forEach(part => part.mesh.geometry.dispose())
    for (const material of [brass, goldTrim, bronze, sand, glass]) material.dispose()
    renderer.dispose()
  }
}
