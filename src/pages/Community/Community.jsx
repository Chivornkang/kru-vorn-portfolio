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
     <PageHead
        kicker={t(['ការងារស្ម័គ្រចិត្ត', 'Volunteering'])}
        title={t(['ការងារសហគមន៍', 'Community work'])}
        lead={t([
          'គ្រូបង្រៀនស្ម័គ្រចិត្ត ICT ក្នុងសហគមន៍មូលដ្ឋាន និងបង្រៀនភាសាអង់គ្លេសទៅកាន់កុមារនៅតំបន់ដាច់ស្រយាល',
          'Volunteering to teach ICT in the local community and English to children in remote areas.'
        ])}
      />
      {/* <PageHead kicker={t(['ការងារស្ម័គ្រចិត្ត', 'Volunteering'])} title={t(['ការងារសហគមន៍', 'Community work'])} lead={t(['ស្ម័គ្រចិត្តបង្រៀន ICT ក្នុងសហគមន៍មូលដ្ឋាន ចាប់តាំងពីត្រឡប់ពីប្រទេសថៃក្នុងឆ្នាំ២០២៥។', 'Volunteer ICT teaching in my local community since returning from Thailand in 2025.'])} /> */}
      <div className="radar" aria-hidden="true"><i /><i /><i />{ICONS.map((Icon, i) => <span key={i} style={{ '--i': i }}><Icon size={22} /></span>)}<b>V</b></div>
      <div className="topics">
        {community.map((c, i) => {
          const Icon = ICONS[i]; return (
            <div className="reveal" style={{ '--d': `${i * 0.12}s` }} key={c.t[1]}>
              <section className="glass"><Icon size={30} /><h3>{t(c.t)}</h3><ul>{c.p.map((x) => <li key={x[1]}>{t(x)}</li>)}</ul></section>
            </div>
          )
        })}
      </div>
      <GuideCard />
     <blockquote className="reveal">
  {t([
    'ការចែករំលែកចំណេះដឹងឌីជីថលទៅក្នុងសាលារៀននិងសហគមន៍ ជាកាតាលីករដ៏ល្អមួយដែលជួយអភិវឌ្ឍសង្គមជាតិយើងក្នុងសម័យបច្ចេកវិទ្យានេះ',
    'Sharing digital knowledge with schools and communities is a great catalyst that helps develop our society in this technological era.'
  ])}
</blockquote>
    </main>
  )
}
