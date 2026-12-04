import { Laptop, Files, MapPin } from 'lucide-react'
import GuideCard from './GuideCard.jsx'
import PageHead from '../../components/PageHead/PageHead.jsx'
import { community } from '../../data/data.js'
import { useLang } from '../../lib/lang.js'
import { useReveal } from '../../lib/effects.js'
import './Community.css'

const ICONS = [Laptop, Files, MapPin]

export default function Community() {
  const { t } = useLang()
  const ref = useReveal()
  return (
    <main className="page community" ref={ref}>
      <PageHead kicker={t(['ការងារស្ម័គ្រចិត្ត', 'Volunteering'])} title={t(['ការងារសហគមន៍', 'Community work'])} lead={t(['ស្ម័គ្រចិត្តបង្រៀន ICT ក្នុងសហគមន៍មូលដ្ឋាន ចាប់តាំងពីត្រឡប់ពីប្រទេសថៃក្នុងឆ្នាំ២០២៥។', 'Volunteer ICT teaching in my local community since returning from Thailand in 2025.'])} />
      <div className="radar" aria-hidden="true"><i /><i /><i />{ICONS.map((Icon, i) => <span key={i} style={{ '--i': i }}><Icon size={22} /></span>)}<b>V</b></div>
      <div className="topics">
        {community.map((c, i) => { const Icon = ICONS[i]; return (
          <div className="reveal" style={{ '--d': `${i * 0.12}s` }} key={c.t[1]}>
            <section className="glass"><Icon size={30} /><h3>{t(c.t)}</h3><ul>{c.p.map((x) => <li key={x[1]}>{t(x)}</li>)}</ul></section>
          </div>
        ) })}
      </div>
      <GuideCard />
      <blockquote className="reveal">{t(['សូម្បីតែចំណេះដឹងឌីជីថលមូលដ្ឋាន ក៏អាចបង្កើតឱកាសពិតប្រាកដសម្រាប់មនុស្ស សាលារៀន និងសហគមន៍។', 'Even basic digital knowledge can create real opportunities for people, schools and communities.'])}</blockquote>
    </main>
  )
}
