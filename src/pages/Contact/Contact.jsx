import { useState } from 'react'
import { Copy, Check, ArrowUpRight, Send } from 'lucide-react'
import { ICONS } from '../../lib/icons.js'
import PageHead from '../../components/PageHead/PageHead.jsx'
import { me, contacts } from '../../data/data.js'
import { useLang } from '../../lib/lang.js'
import { spotlight } from '../../lib/effects.js'
import './Contact.css'

export default function Contact() {
  const { t } = useLang()
  const [copied, setCopied] = useState('')
  const [msg, setMsg] = useState({ name: '', text: '' })
  const copy = (v) => navigator.clipboard?.writeText(v).then(() => { setCopied(v); setTimeout(() => setCopied(''), 1600) })
  const send = (e) => {
    e.preventDefault()
    location.href = `mailto:${me.email}?subject=${encodeURIComponent('Portfolio: ' + msg.name)}&body=${encodeURIComponent(msg.text)}`
  }
  return (
    <main className="page contact">
      <PageHead kicker={t(['តោះនិយាយគ្នា', "Let's talk"])} title={t(['ទំនាក់ទំនង', 'Contact'])} lead={t(['រីករាយទទួលការងារបង្រៀន ICT និងអភិវឌ្ឍវេបសាយ។', 'Open to teaching, ICT and web development work.'])} />
      <div className="split">
        <div className="ways">
          {contacts.map((c, i) => { const Icon = ICONS[c.icon]; return (
            <div className="way glass" style={{ '--i': i, '--c': c.c }} key={c.icon} onPointerMove={spotlight}>
              <span className="ico"><Icon /></span>
              <a href={c.href} target={c.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer"><small>{t(c.label)}</small>{c.value}</a>
              <button onClick={() => copy(c.href.startsWith('http') ? c.href : c.value)} aria-label="Copy">{copied === (c.href.startsWith('http') ? c.href : c.value) ? <Check size={18} /> : <Copy size={18} />}</button>
              <ArrowUpRight className="go" size={18} aria-hidden="true" />
            </div>
          ) })}
        </div>
        {/* <div className="formwrap">
          <form onSubmit={send}>
            <label>{t(['ឈ្មោះរបស់អ្នក', 'Your name'])}<input required value={msg.name} onChange={(e) => setMsg({ ...msg, name: e.target.value })} /></label>
            <label>{t(['សារ', 'Message'])}<textarea required rows="5" value={msg.text} onChange={(e) => setMsg({ ...msg, text: e.target.value })} /></label>
            <button className="btn" type="submit"><Send size={17} /> {t(['ផ្ញើតាមអ៊ីមែល', 'Send by email'])}</button>
          </form>
        </div> */}
      </div>
    </main>
  )
}
