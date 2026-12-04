import { ICONS } from '../../lib/icons.js'
import PageHead from '../../components/PageHead/PageHead.jsx'
import { skills } from '../../data/data.js'
import { useLang } from '../../lib/lang.js'
import { spotlight, useReveal } from '../../lib/effects.js'
import './Skills.css'

const BAND = ['Flutter', 'Android', 'React', 'JavaScript', 'Node.js', 'Python', 'PHP', 'SQLite', 'HTML', 'CSS', 'Photoshop', 'Illustrator']

export default function Skills() {
  const { t } = useLang()
  const ref = useReveal()
  return (
    <main className="page skills" ref={ref}>
      <PageHead kicker={t(['ប្រអប់ឧបករណ៍', 'Toolbox'])} title={t(['ជំនាញ', 'Skills'])} lead={t(['ឧបករណ៍ដែលខ្ញុំប្រើសម្រាប់បង្កើត និងគាំទ្រ។', 'Tools I use to build and support.'])} />
      <div className="marquee" aria-hidden="true"><div>{[...BAND, ...BAND].map((s, i) => <span key={i}>{s}</span>)}</div></div>
      <div className="bento">
        {skills.map((g, i) => { const Icon = ICONS[g.icon]; return (
          <div className="cell reveal" style={{ '--d': `${i * 0.08}s` }} key={g.t[1]}>
            <section className="glass" style={{ '--c': g.c }} onPointerMove={spotlight}>
              <span className="ico"><Icon /></span>
              <h3>{t(g.t)}</h3>
              <ul>{g.v.map((s, j) => <li key={t(s)} style={{ '--j': j }}>{t(s)}</li>)}</ul>
            </section>
          </div>
        ) })}
      </div>
    </main>
  )
}
