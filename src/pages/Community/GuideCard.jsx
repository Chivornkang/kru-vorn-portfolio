import { MapPin, ArrowUpRight } from 'lucide-react'
import { guide } from '../../data/data.js'
import { useLang } from '../../lib/lang.js'
import './GuideCard.css'

export default function GuideCard() {
  const { t } = useLang()
  return (
    <div className="reveal">
      <article className="guide glass">
        <span className="pin"><MapPin size={34} /></span>
        <div><h3>{t(guide.t)}</h3><p>{t(guide.d)}</p></div>
        <a className="btn" href={guide.link} target="_blank" rel="noreferrer">{t(guide.ll)} <ArrowUpRight size={18} /></a>
      </article>
    </div>
  )
}
