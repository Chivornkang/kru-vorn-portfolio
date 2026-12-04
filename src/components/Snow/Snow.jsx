import { useEffect, useRef } from 'react'
import './Snow.css'

/* Emblem and flag drifting like snow. They blur softly when passing under text or cards. */
const KINDS = [
  { name: 'emblem', size: 46 },
  { name: 'flag', size: 42, wave: true },
]
const PAD = 24 // transparent margin baked into the *-blur.png files
const CARDS = '.glass, .lanyard .stage, .dock, .formwrap, .about-p img, .portrait'
const TEXT = '.hello, .intro h1, .typed, .sum, .head, .stitle h2, .stitle p, .about-p p, .story p, .about h2, .community blockquote, .foot'

const load = (src) => Object.assign(new Image(), { src })
const ready = (img) => img.complete && img.naturalWidth > 0

/* Screen areas covered by cards, and by each line of text */
function findZones() {
  const zones = [...document.querySelectorAll(CARDS)].map((el) => el.getBoundingClientRect())
  const range = document.createRange()
  for (const el of document.querySelectorAll(TEXT)) {
    range.selectNodeContents(el)
    zones.push(...range.getClientRects())
  }
  return zones.filter((r) => r.width > 0 && r.bottom > -60 && r.top < window.innerHeight + 60)
}

export default function Snow() {
  const ref = useRef(null)
  useEffect(() => {
    const canvas = ref.current, ctx = canvas.getContext('2d')
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const art = KINDS.map((k) => ({ ...k, sharp: load(`/snow/${k.name}.png`), soft: load(`/snow/${k.name}-blur.png`) }))
    const rand = (a, b) => a + Math.random() * (b - a)
    const pointer = { x: -999, y: -999 }
    let W = 0, H = 0, flakes = [], zones = [], id, last = 0, frame = 0, scrolled = window.scrollY

    const make = (i) => {
      const depth = rand(0.4, 1)
      return {
        art: art[i % art.length], depth, blur: 0,
        x: rand(0, W), y: rand(0, H), px: 0, py: 0,
        vx: rand(-14, 14), vy: (i % 5 === 0 ? -1 : 1) * rand(12, 32) * depth,
        phase: rand(0, 6.28), speed: rand(0.5, 1.1),
      }
    }
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      W = window.innerWidth; H = window.innerHeight
      canvas.width = W * dpr; canvas.height = H * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const count = W < 700 ? 14 : 28
      if (flakes.length !== count) flakes = Array.from({ length: count }, (_, i) => make(i)).sort((a, b) => a.depth - b.depth)
    }

    /* Draws an image centred on 0,0. Flags are drawn in slices so the cloth waves. */
    const paint = (img, w, h, wave, phase, alpha) => {
      if (alpha < 0.01 || !ready(img)) return
      ctx.globalAlpha = alpha
      if (!wave) { ctx.drawImage(img, -w / 2, -h / 2, w, h); return }
      const n = 14, sw = img.naturalWidth / n, dw = w / n
      for (let i = 0; i < n; i++) {
        const lift = Math.sin(phase * 3.2 - i * 0.5) * h * 0.09 * (i / n)
        ctx.drawImage(img, i * sw, 0, sw, img.naturalHeight, -w / 2 + i * dw, -h / 2 + lift, dw + 0.6, h)
      }
    }

    const draw = (now) => {
      const dt = Math.min((now - last) / 1000 || 0, 0.05); last = now
      const shift = window.scrollY - scrolled; scrolled = window.scrollY
      if (frame++ % 4 === 0 || shift) zones = findZones()
      ctx.clearRect(0, 0, W, H)
      for (const f of flakes) {
        if (!still) {
          f.phase += dt * f.speed
          f.x += (f.vx + Math.sin(f.phase) * 26 + f.px) * dt
          f.y += (f.vy + Math.cos(f.phase * 0.7) * 14 + f.py) * dt - shift * f.depth * 0.25
          /* gentle push away from the mouse or finger */
          const dx = f.x - pointer.x, dy = f.y - pointer.y, d = Math.hypot(dx, dy)
          if (d < 130 && d > 1) { const push = (1 - d / 130) * 900 * dt; f.px += (dx / d) * push; f.py += (dy / d) * push }
          f.px *= 0.95; f.py *= 0.95
        }
        const m = 70
        if (f.x < -m) f.x = W + m; else if (f.x > W + m) f.x = -m
        if (f.y < -m) f.y = ((f.y + m) % (H + 2 * m)) + H + m; else if (f.y > H + m) f.y = ((f.y + m) % (H + 2 * m)) - m
        if (!ready(f.art.sharp)) continue

        const w = f.art.size * f.depth, k = w / f.art.sharp.naturalWidth, h = f.art.sharp.naturalHeight * k
        const covered = zones.some((r) => f.x + w * 0.3 > r.left && f.x - w * 0.3 < r.right && f.y + h * 0.3 > r.top && f.y - h * 0.3 < r.bottom)
        f.blur += ((covered ? 1 : 0) - f.blur) * (still ? 1 : Math.min(dt * 7, 1))
        const alpha = 0.35 + f.depth * 0.55
        ctx.save()
        ctx.translate(f.x, f.y)
        ctx.rotate(Math.sin(f.phase) * 0.2)
        ctx.scale(1 + f.blur * 0.12, 1 + f.blur * 0.12)
        paint(f.art.sharp, w, h, f.art.wave, f.phase, alpha * (1 - f.blur))
        paint(f.art.soft, w + PAD * 2 * k, h + PAD * 2 * k, f.art.wave, f.phase, alpha * f.blur * 0.6)
        ctx.restore()
      }
      if (!still) id = requestAnimationFrame(draw)
    }

    const redraw = () => { cancelAnimationFrame(id); id = requestAnimationFrame(draw) }
    const move = (e) => { pointer.x = e.clientX; pointer.y = e.clientY }
    const leave = () => { pointer.x = pointer.y = -999 }
    const onResize = () => { resize(); if (still) redraw() }
    resize(); redraw()
    if (still) { art.forEach((a) => { a.sharp.onload = a.soft.onload = redraw }); window.addEventListener('scroll', redraw, { passive: true }) }
    window.addEventListener('resize', onResize)
    window.addEventListener('pointermove', move, { passive: true })
    window.addEventListener('pointerdown', move, { passive: true })
    window.addEventListener('pointerup', leave)
    window.addEventListener('pointercancel', leave)
    document.addEventListener('mouseleave', leave)
    return () => {
      cancelAnimationFrame(id)
      window.removeEventListener('scroll', redraw)
      window.removeEventListener('resize', onResize)
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerdown', move)
      window.removeEventListener('pointerup', leave)
      window.removeEventListener('pointercancel', leave)
      document.removeEventListener('mouseleave', leave)
    }
  }, [])
  return <canvas ref={ref} className="snow" aria-hidden="true" />
}
