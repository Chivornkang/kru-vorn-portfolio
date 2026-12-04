import SectionTitle from '../../../components/SectionTitle/SectionTitle.jsx'
import { experience } from '../../../data/data.js'
import { useLang } from '../../../lib/lang.js'
import { spotlight } from '../../../lib/effects.js'

export default function ExperiencePreview() {
  const { t } = useLang()
  return (
    <section className="block">
      <SectionTitle kicker={['ដំណើរការងារ', 'Career journey']} title={['បទពិសោធន៍', 'Experience']} to="experience" />
      <div className="exp-p">
        {experience.map((e, i) => (
          <div className="reveal" style={{ '--d': `${i * 0.12}s` }} key={e.t[1] + e.d[1]}>
            <article className="glass lift" onPointerMove={spotlight}>
              <i className={e.now ? 'now' : ''} /><small>{t(e.d)}</small><h3>{t(e.t)}</h3><p>{t(e.o)}</p>
            </article>
          </div>
        ))}
      </div>
    </section>
  )
}
