import { ArrowUpRight } from 'lucide-react'
import { ICONS } from '../../lib/icons.js'
import PageHead from '../../components/PageHead/PageHead.jsx'
import { projects } from '../../data/data.js'
import { useLang } from '../../lib/lang.js'
import { spotlight, useReveal } from '../../lib/effects.js'
import './Projects.css'

export default function Projects() {
  const { t } = useLang()
  const ref = useReveal()
  return (
    <main className="page projects" ref={ref}>
      <PageHead kicker={t(['ស្នាដៃជ្រើសរើស', 'Selected work'])} title={t(['គម្រោង', 'Projects'])} lead={t(['កម្មវិធីសម្រាប់សាលារៀន គ្រូបង្រៀន ហិរញ្ញវត្ថុផ្ទាល់ខ្លួន និងទីតាំងក្នុងកម្ពុជា។', 'Apps for schools, teachers, personal finance and Cambodian locations.'])} />
      {projects.map((p, i) => { const Icon = ICONS[p.icon]; return (
        <div className="reveal" key={p.n}>
          <article className="project glass" style={{ '--a': p.c[0], '--b': p.c[1] }} onPointerMove={spotlight}>
            <div className="shot" aria-hidden="true">
              <div className="window">
                <div className="bar"><i /><i /><i /></div>
                <div className="screen">{p.logo ? <img src={p.logo} alt="" /> : <Icon size={54} strokeWidth={1.4} />}<span /><span /><span /></div>
              </div>
            </div>
            <div className="text">
              <b className="num">0{i + 1}</b>
              <h2>{p.n}</h2><p className="sub">{t(p.s)}</p><p>{t(p.d)}</p>
              <ul className="feat">{p.f.map((x) => <li key={x[1]}>{t(x)}</li>)}</ul>
              <div className="tech">{p.tech.map((x) => <span className="tag" key={x}>{x}</span>)}</div>
              {p.link && <a className="btn" href={p.link} target="_blank" rel="noreferrer">{t(p.ll)} <ArrowUpRight size={18} /></a>}
            </div>
          </article>
        </div>
      ) })}
    </main>
  )
}
