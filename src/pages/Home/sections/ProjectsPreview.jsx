import { ArrowUpRight } from 'lucide-react'
import SectionTitle from '../../../components/SectionTitle/SectionTitle.jsx'
import { projects } from '../../../data/data.js'
import { useLang } from '../../../lib/lang.js'
import { spotlight } from '../../../lib/effects.js'
import { ICONS } from '../../../lib/icons.js'

export default function ProjectsPreview() {
  const { t } = useLang()
  return (
    <section className="block">
      <SectionTitle kicker={['ស្នាដៃជ្រើសរើស', 'Selected work']} title={['គម្រោង', 'Projects']} to="projects" />
      <div className="proj-p">
        {projects.map((p, i) => { const Icon = ICONS[p.icon]; return (
          <div className="reveal" style={{ '--d': `${(i % 2) * 0.12}s` }} key={p.n}>
            <article className="glass lift" style={{ '--a': p.c[0], '--b': p.c[1] }} onPointerMove={spotlight}>
              <div className="cover">{p.logo ? <img src={p.logo} alt="" loading="lazy" /> : <Icon size={60} strokeWidth={1.3} />}</div>
              <div className="pinfo">
                <h3>{p.n}</h3><p className="sub">{t(p.s)}</p><p>{t(p.d)}</p>
                <div>{p.tech.map((x) => <span className="tag" key={x}>{x}</span>)}</div>
                {p.link && <a href={p.link} target="_blank" rel="noreferrer">{t(p.ll)} <ArrowUpRight size={16} /></a>}
              </div>
            </article>
          </div>
        ) })}
      </div>
    </section>
  )
}
