import SectionTitle from '../../../components/SectionTitle/SectionTitle.jsx'
import { skills } from '../../../data/data.js'
import { useLang } from '../../../lib/lang.js'
import { spotlight } from '../../../lib/effects.js'
import { ICONS } from '../../../lib/icons.js'

export default function SkillsPreview() {
  const { t } = useLang()
  return (
    <section className="block">
      <SectionTitle kicker={['ប្រអប់ឧបករណ៍', 'Toolbox']} title={['ជំនាញ', 'Skills']} to="skills" />
      <div className="skill-p">
        {skills.map((g, i) => { const Icon = ICONS[g.icon]; return (
          <div className="reveal" style={{ '--d': `${i * 0.07}s` }} key={g.t[1]}>
            <article className="glass lift" style={{ '--c': g.c }} onPointerMove={spotlight}>
              <span><Icon /></span><div><h3>{t(g.t)}</h3><p>{g.v.slice(0, 3).map((v) => t(v)).join(' · ')}</p></div>
            </article>
          </div>
        ) })}
      </div>
    </section>
  )
}
