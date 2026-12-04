import { useEffect, useRef } from 'react'
import { useLang } from '../../lib/lang.js'
import './Timeline.css'

/* items: [{ d, t, o, p: [...], now }] */
export default function Timeline({ items }) {
  const { t } = useLang()
  const line = useRef(null)
  useEffect(() => {
    const f = () => {
      const r = line.current.getBoundingClientRect()
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4
      const p = atEnd ? 1 : Math.min(Math.max((window.innerHeight * 0.75 - r.top) / r.height, 0), 1)
      line.current.style.setProperty('--p', p)
    }
    f(); window.addEventListener('scroll', f, { passive: true }); window.addEventListener('resize', f)
    return () => { window.removeEventListener('scroll', f); window.removeEventListener('resize', f) }
  }, [])
  return (
    <div className="timeline" ref={line}>
      {items.map((e) => (
        <article className="step reveal" key={e.d[1] + e.t[1]}>
          <span className={'node' + (e.now ? ' now' : '')} />
          <p className="when">{t(e.d)}</p>
          <div className="glass body">
            <h3>{t(e.t)}</h3><p className="org">{t(e.o)}</p>
            <ul>{e.p.map((x) => <li key={x[1]}>{t(x)}</li>)}</ul>
          </div>
        </article>
      ))}
    </div>
  )
}
