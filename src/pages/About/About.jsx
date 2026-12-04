import { GraduationCap } from 'lucide-react'
import PageHead from '../../components/PageHead/PageHead.jsx'
import { about, education, me } from '../../data/data.js'
import { useLang } from '../../lib/lang.js'
import { spotlight, useReveal } from '../../lib/effects.js'
import './About.css'

export default function About() {
  const { t } = useLang()
  const ref = useReveal()
  return (
    <main className="page about" ref={ref}>
      <PageHead kicker={t(['រឿងរ៉ាវរបស់ខ្ញុំ', 'My story'])} title={t(['អំពីខ្ញុំ', 'About me'])} />
      <div className="story">
        <figure className="portrait reveal"><div><img src="/photo.jpg" alt={me.en} /></div><figcaption className="glass">{t(me.name)}<small>{t(me.role)}</small></figcaption></figure>
        <div>{about.map((p, i) => <p key={i} className="reveal" style={{ '--d': `${i * 0.1}s` }}>{t(p)}</p>)}</div>
      </div>
      <h2 className="reveal"><GraduationCap /> {t(['ការសិក្សា', 'Education'])}</h2>
      <div className="edu">
        {education.map((e, i) => (
          <div className="reveal" style={{ '--d': `${i * 0.12}s` }} key={e.y}>
            <article className="glass" onPointerMove={spotlight}>
              <b className="grad">{e.y}</b><h3>{t(e.t)}</h3><p>{t(e.o)}</p><span className="tag">{t(e.p)}</span>
            </article>
          </div>
        ))}
      </div>
    </main>
  )
}
