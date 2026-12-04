import SectionTitle from '../../../components/SectionTitle/SectionTitle.jsx'
import { about, education, me } from '../../../data/data.js'
import { useLang } from '../../../lib/lang.js'

export default function AboutPreview() {
  const { t } = useLang()
  return (
    <section className="block" id="overview">
      <SectionTitle kicker={['រឿងរ៉ាវរបស់ខ្ញុំ', 'My story']} title={['អំពីខ្ញុំ', 'About me']} to="about" />
      <div className="about-p">
        <div className="reveal"><img src="/photo.jpg" alt={me.en} loading="lazy" /></div>
        <div className="reveal" style={{ '--d': '.1s' }}>
          <p className="big">{t(about[0])}</p><p>{t(about[3])}</p>
          <ul>{education.map((e) => <li className="glass" key={e.y}><b className="grad">{e.y}</b>{t(e.t)}</li>)}</ul>
        </div>
      </div>
    </section>
  )
}
