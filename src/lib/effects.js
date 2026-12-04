import { useEffect, useRef, useState } from 'react'

/* Adds .in to every .reveal inside the ref when it scrolls into view */
export function useReveal() {
  const ref = useRef(null)
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) }
    }), { threshold: 0.12 })
    ref.current?.querySelectorAll('.reveal').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
  return ref
}

/* Writes pointer position into CSS variables --mx / --my */
export function spotlight(e) {
  const r = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
  e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
}

export function useTyping(words) {
  const [text, setText] = useState('')
  const key = words.join('|')
  useEffect(() => {
    const list = key.split('|').map((w) => Array.from(new Intl.Segmenter().segment(w), (s) => s.segment))
    let w = 0, n = 0, dir = 1, id
    const tick = () => {
      n += dir
      setText(list[w].slice(0, n).join(''))
      let wait = dir > 0 ? 90 : 40
      if (n === list[w].length) { dir = -1; wait = 1800 }
      else if (n === 0) { dir = 1; w = (w + 1) % list.length; wait = 300 }
      id = setTimeout(tick, wait)
    }
    tick()
    return () => clearTimeout(id)
  }, [key])
  return text
}

export function useCount(target, ms = 1400) {
  const [n, setN] = useState(0)
  useEffect(() => {
    let id; const start = performance.now()
    const step = (now) => {
      const p = Math.min((now - start) / ms, 1)
      setN(Math.round(target * (1 - Math.pow(1 - p, 3))))
      if (p < 1) id = requestAnimationFrame(step)
    }
    id = requestAnimationFrame(step)
    return () => cancelAnimationFrame(id)
  }, [target, ms])
  return n
}
