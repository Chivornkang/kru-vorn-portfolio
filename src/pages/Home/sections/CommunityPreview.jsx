import SectionTitle from '../../../components/SectionTitle/SectionTitle.jsx'
import GuideCard from '../../Community/GuideCard.jsx'
import { community } from '../../../data/data.js'
import { useLang } from '../../../lib/lang.js'
import { spotlight } from '../../../lib/effects.js'

export default function CommunityPreview() {
  const { t } = useLang()
  return (
    <section className="block">
      <SectionTitle kicker={['ការងារស្ម័គ្រចិត្ត', 'Volunteering']} title={['ការងារសហគមន៍', 'Community work']} to="community" />
      <div className="com-p">
        {community.map((c, i) => (
          <div className="reveal" style={{ '--d': `${i * 0.12}s` }} key={c.t[1]}>
            <article className="glass lift" onPointerMove={spotlight}><b className="grad">0{i + 1}</b><h3>{t(c.t)}</h3><p>{t(c.p[0])}</p></article>
          </div>
        ))}
      </div>
      <GuideCard />
    </section>
  )
}
