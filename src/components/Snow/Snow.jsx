import { useEffect, useRef } from 'react'
import './Snow.css'

/* Emblem and flag drifting up, down, left and right like snow */
const SOURCES = ['/snow/emblem.png', '/snow/flag.png']

export default function Snow() {
  const ref = useRef(null)
  useEffect(() => {
    const canvas = ref.current, ctx = canvas.getContext('2d')
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const images = SOURCES.map((src) => Object.assign(new Image(), { src }))
    const rand = (a, b) => a + Math.random() * (b - a)
    let W = 0, H = 0, flakes = [], id, last = 0

    const make = (i) => {
      const depth = rand(0.35, 1)
      return {
        img: images[i % 2], depth,
        x: rand(0, W), y: rand(0, H),
        size: (i % 2 ? 46 : 38) * depth,
        vx: rand(-16, 16),
        vy: (i % 5 === 0 ? -1 : 1) * rand(12, 34) * depth,
        phase: rand(0, 6.28), speed: rand(0.5, 1.2),
      }
    }
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      W = window.innerWidth; H = window.innerHeight
      canvas.width = W * dpr; canvas.height = H * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const count = W < 700 ? 14 : 28
      if (flakes.length !== count) flakes = Array.from({ length: count }, (_, i) => make(i))
    }
    const draw = (now) => {
      const dt = Math.min((now - last) / 1000 || 0, 0.05); last = now
      ctx.clearRect(0, 0, W, H)
      for (const f of flakes) {
        f.phase += dt * f.speed
        f.x += (f.vx + Math.sin(f.phase) * 28) * dt
        f.y += (f.vy + Math.cos(f.phase * 0.7) * 14) * dt
        const m = 60
        if (f.x < -m) f.x = W + m; else if (f.x > W + m) f.x = -m
        if (f.y < -m) f.y = H + m; else if (f.y > H + m) f.y = -m
        if (!f.img.complete || !f.img.naturalWidth) continue
        const h = f.size * (f.img.naturalHeight / f.img.naturalWidth)
        ctx.save()
        ctx.globalAlpha = 0.25 + f.depth * 0.5
        ctx.translate(f.x, f.y)
        ctx.rotate(Math.sin(f.phase) * 0.22)
        ctx.drawImage(f.img, -f.size / 2, -h / 2, f.size, h)
        ctx.restore()
      }
      if (!still) id = requestAnimationFrame(draw)
    }
    resize()
    id = requestAnimationFrame(draw)
    if (still) images.forEach((i) => { i.onload = () => requestAnimationFrame(draw) })
    window.addEventListener('resize', resize)
    return () => { cancelAnimationFrame(id); window.removeEventListener('resize', resize) }
  }, [])
  return <canvas ref={ref} className="snow" aria-hidden="true" />
}
