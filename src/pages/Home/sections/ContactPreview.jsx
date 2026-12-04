import SectionTitle from '../../../components/SectionTitle/SectionTitle.jsx'
import { contacts } from '../../../data/data.js'
import { useLang } from '../../../lib/lang.js'
import { spotlight } from '../../../lib/effects.js'
import { ICONS } from '../../../lib/icons.js'

export default function ContactPreview() {
  const { t } = useLang()
  return (
    <section className="block">
      <SectionTitle kicker={['តោះនិយាយគ្នា', "Let's talk"]} title={['ទាក់ទងខ្ញុំ', 'Contact me']} to="contact" />
      <div className="con-p">
        {contacts.map((c, i) => { const Icon = ICONS[c.icon]; return (
          <div className="reveal" style={{ '--d': `${i * 0.07}s` }} key={c.icon}>
            <a className="glass lift" style={{ '--c': c.c }} href={c.href} target={c.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" onPointerMove={spotlight}>
              <span><Icon /></span><div><small>{t(c.label)}</small>{c.value}</div>
            </a>
          </div>
        ) })}
      </div>
    </section>
  )
}
