import { ArrowRight } from 'lucide-react'
import { useLang } from '../../lib/lang.js'
import './SectionTitle.css'

export default function SectionTitle({ kicker, title, to }) {
  const { t } = useLang()
  return (
    <div className="stitle reveal">
      <div><p>{t(kicker)}</p><h2><span className="grad">{t(title)}</span></h2></div>
      <a className="btn ghost" href={'#' + to}>{t(['មើលលម្អិត', 'View details'])} <ArrowRight size={17} /></a>
    </div>
  )
}
