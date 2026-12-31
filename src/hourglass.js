import {
  AmbientLight, ConeGeometry, CylinderGeometry, DirectionalLight, DoubleSide,
  Group, LatheGeometry, Mesh, MeshPhongMaterial, PerspectiveCamera, Scene,
  TorusGeometry, Vector2, WebGLRenderer,
} from 'three'

// A small, independent scene keeps the 3D work off the full-screen background.
export function mountHourglass(canvas, progress) {
  const context = canvas.getContext('webgl2', { antialias: true, alpha: true })
  if (!context) return
  const renderer = new WebGLRenderer({ canvas, context, antialias: true, alpha: true })
  renderer.setSize(192, 192, false)
  const camera = new PerspectiveCamera(29, 1, 0.1, 20)
  camera.position.z = 5.8
  const scene = new Scene()
  const watch = new Group()
  watch.rotation.order = 'ZXY'
  scene.add(watch)
  const brass = new MeshPhongMaterial({ color: 0xc68e49, specular: 0xffe5ae, shininess: 34 })
  const bronze = new MeshPhongMaterial({ color: 0x573321, specular: 0xd9994f, shininess: 20 })
  const sand = new MeshPhongMaterial({ color: 0xb76729, shininess: 4 })
  const glass = new MeshPhongMaterial({
    color: 0x688485, opacity: 0.38, transparent: true, side: DoubleSide,
    specular: 0xffffff, shininess: 24, depthWrite: false,
  })

  function piece(geometry, material, y, x = 0, z = 0) {
    const part = new Mesh(geometry, material)
    part.position.set(x, y, z)
    watch.add(part)
    return part
  }
  const profile = [[0, -0.98], [0.3, -0.98], [0.46, -0.88], [0.49, -0.68], [0.44, -0.5],
    [0.12, -0.12], [0.06, 0], [0.12, 0.12], [0.44, 0.5], [0.49, 0.68], [0.46, 0.88], [0.3, 0.98], [0, 0.98]]
  piece(new LatheGeometry(profile.map(([x,y]) => new Vector2(x, y)), 40), glass, 0)
  piece(new ConeGeometry(0.41, 0.52, 32), sand, 0.36).rotation.z = Math.PI
  piece(new CylinderGeometry(0.41, 0.32, 0.21, 32), sand, -0.84)
  piece(new ConeGeometry(0.41, 0.22, 32), sand, -0.63)
  piece(new CylinderGeometry(0.014, 0.014, 0.7, 6), sand, -0.21)
  for (const sign of [-1, 1]) {
    piece(new CylinderGeometry(0.75, 0.75, 0.13, 48), bronze, sign * 1.06)
    piece(new CylinderGeometry(0.6, 0.6, 0.09, 48), brass, sign * 1.17)
    piece(new TorusGeometry(0.72, 0.052, 10, 48), brass, sign * 1.1).rotation.x = Math.PI / 2
    piece(new TorusGeometry(0.68, 0.025, 8, 48), brass, sign * 0.99).rotation.x = Math.PI / 2
  }
  for (let i = 0; i < 3; i++) {
    const angle = (i * 2 * Math.PI) / 3
    const x = Math.sin(angle) * 0.62
    const z = -Math.cos(angle) * 0.62
    piece(new CylinderGeometry(0.042, 0.042, 2, 10), bronze, 0, x, z)
    for (const y of [-0.84, 0, 0.84]) {
      piece(new CylinderGeometry(0.074, 0.074, 0.17, 12), brass, y, x, z)
    }
  }
  const key = new DirectionalLight(0xfff1d6, 2.6)
  key.position.set(3, 5, 6)
  const rim = new DirectionalLight(0xffcf8f, 2)
  rim.position.set(-4, 1, -2)
  scene.add(new AmbientLight(0xfff7eb, 1.05), key, rim)

  let frame = 0
  let last = -100
  function animate(time) {
    frame = requestAnimationFrame(animate)
    if (time - last < 32 || progress.current >= 0.64) return
    last = time
    watch.rotation.set(0.13, 0.46 * Math.sin(time * 0.00073) + progress.current * 4, progress.current * 2.7)
    renderer.render(scene, camera)
    if (!canvas.style.opacity) {
      canvas.style.opacity = '1'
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
    cancelAnimationFrame(frame)
    canvas.style.opacity = ''
    canvas.previousElementSibling.style.opacity = ''
    watch.children.forEach(part => part.geometry.dispose())
    for (const material of [brass, bronze, sand, glass]) material.dispose()
    renderer.dispose()
  }
}
