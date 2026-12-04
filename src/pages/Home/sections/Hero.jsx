import { ArrowRight, Send, ChevronDown } from 'lucide-react'
import IdCard from '../../../components/IdCard/IdCard.jsx'
import { me, projects } from '../../../data/data.js'
import { useLang } from '../../../lib/lang.js'
import { useCount, useTyping } from '../../../lib/effects.js'

const km = (n) => String(n).replace(/\d/g, (d) => '០១២៣៤៥៦៧៨៩'[d])
function Stat({ value, label }) {
  const { lang } = useLang()
  const n = useCount(value)
  return <div className="stat glass"><b className="grad">{lang === 'km' ? km(n) : n}</b><span>{label}</span></div>
}

export default function Hero() {
  const { t } = useLang()
  const typed = useTyping([t(me.role),  t(['ជំរុញអក្ខរកម្មឌីជីថល', 'Digital Literacy Advocate'])])
  // const typed = useTyping([t(me.role), t(['អ្នកអភិវឌ្ឍវេបសាយ', 'Web Developer']), t(['អ្នកបង្កើតកម្មវិធី Flutter', 'Flutter App Builder']), t(['អ្នកជំរុញអក្ខរកម្មឌីជីថល', 'Digital Literacy Advocate'])])
  const down = () => document.getElementById('overview')?.scrollIntoView({ behavior: 'smooth' })
  return (
    <div className="hero">
      <section className="intro">
        <p className="pill glass"><i />{t(['@chivornkang', '@chivornkang'])}</p>
        <p className="hello">{t(['សួស្តី ខ្ញុំឈ្មោះ', 'Hello, I am'])}</p>
        <h1><span className="grad">{t(me.name)}</span></h1>
        <p className="typed">{typed}<i /></p>
        <p className="sum">{t(['ខ្ញុំភ្ជាប់ការអប់រំ ការអភិវឌ្ឍកម្មវិធី និងជំនាញឌីជីថល សម្រាប់សាលារៀន និងសហគមន៍នៅកម្ពុជា។', 'I connect education, software development and digital skills for schools and local communities in Cambodia.'])}</p>
        <div className="cta">
          <a className="btn" href="#projects">{t(['មើលស្នាដៃ', 'See my work'])} <ArrowRight size={18} /></a>
          <a className="btn ghost" href="#contact"><Send size={17} /> {t(['ទាក់ទងខ្ញុំ', 'Get in touch'])}</a>
        </div>
        <div className="stats">
          <Stat value={2018} label={t(['ចាប់ផ្តើមបង្រៀន', 'Teaching since'])} />
          <Stat value={projects.length} label={t(['គម្រោងសំខាន់ៗ', 'Featured projects'])} />
          <Stat value={3} label={t(['ភាសា', 'Languages'])} />
        </div>
      </section>
      <section className="badge"><IdCard /></section>
      <button className="down" onClick={down} aria-label="Scroll down"><ChevronDown /></button>
    </div>
  )
}
