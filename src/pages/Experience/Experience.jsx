import { useEffect, useRef } from 'react'
import PageHead from '../../components/PageHead/PageHead.jsx'
import { experience } from '../../data/data.js'
import { useLang } from '../../lib/lang.js'
import { useReveal } from '../../lib/effects.js'
import './Experience.css'

export default function Experience() {
  const { t } = useLang()
  const ref = useReveal()
  const line = useRef(null)
  useEffect(() => {
    const f = () => {
      const r = line.current.getBoundingClientRect()
      const p = Math.min(Math.max((window.innerHeight * 0.7 - r.top) / r.height, 0), 1)
      line.current.style.setProperty('--p', p)
    }
    f(); window.addEventListener('scroll', f, { passive: true }); window.addEventListener('resize', f)
    return () => { window.removeEventListener('scroll', f); window.removeEventListener('resize', f) }
  }, [])
  return (
    <main className="page exp" ref={ref}>
      <PageHead kicker={t(['ដំណើរការងារ', 'Career journey'])} title={t(['បទពិសោធន៍', 'Experience'])} lead={t(['ការបង្រៀន ជំនួយ IT ក្នុងសាលា និងរដ្ឋបាល។', 'Teaching, school IT support and administration.'])} />
      <div className="timeline" ref={line}>
        {experience.map((e) => (
          <article className="step reveal" key={e.t[1] + e.o}>
            <span className={'node' + (e.now ? ' now' : '')} />
            <p className="when">{t(e.d)}</p>
            <div className="glass body">
              <h3>{t(e.t)}</h3><p className="org">{t(e.o)}</p>
              <ul>{e.p.map((x) => <li key={x[1]}>{t(x)}</li>)}</ul>
            </div>
          </article>
        ))}
      </div>
    </main>
  )
}
