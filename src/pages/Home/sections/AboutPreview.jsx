import SectionTitle from '../../../components/SectionTitle/SectionTitle.jsx'
import { about, education, me } from '../../../data/data.js'
import { useLang } from '../../../lib/lang.js'
import { spotlight } from '../../../lib/effects.js'

export default function AboutPreview() {
  const { t } = useLang()
  return (
    <section className="block" id="overview">
      <SectionTitle kicker={['រឿងរ៉ាវរបស់ខ្ញុំ', 'My story']} title={['អំពីខ្ញុំ', 'About me']} to="about" />
      <div className="about-p">
        <div className="reveal"><img src="/photo.jpg" alt={me.en} loading="lazy" /></div>
        <div className="reveal" style={{ '--d': '.1s' }}>
          <p className="big">{t(about[0])}</p><p>{t(about[3])}</p>
        </div>
      </div>
      <div className="exp-p edu-p">
        {education.map((e, i) => (
          <div className="reveal" style={{ '--d': `${i * 0.12}s` }} key={e.d[1]}>
            <article className="glass lift" onPointerMove={spotlight}><i /><small>{t(e.d)}</small><h3>{t(e.t)}</h3><p>{t(e.o)}</p></article>
          </div>
        ))}
      </div>
    </section>
  )
}
