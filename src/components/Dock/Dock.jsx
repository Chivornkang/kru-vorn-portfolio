import { useEffect, useState } from 'react'
import { Home, User, Briefcase, Wrench, FolderGit2, HeartHandshake, Mail, Sun, Moon, Menu, X, Snowflake } from 'lucide-react'
import { useLang } from '../../lib/lang.js'
import './Dock.css'

const NAV = [
  ['home', ['ទំព័រដើម', 'Home'], Home], ['about', ['អំពីខ្ញុំ', 'About'], User],
  ['experience', ['បទពិសោធន៍', 'Experience'], Briefcase], ['skills', ['ជំនាញ', 'Skills'], Wrench],
  ['projects', ['គម្រោង', 'Projects'], FolderGit2], ['community', ['សហគមន៍', 'Community'], HeartHandshake],
  ['contact', ['ទំនាក់ទំនង', 'Contact'], Mail],
]

export default function Dock({ route, lang, setLang, theme, setTheme, snow, setSnow }) {
  const { t } = useLang()
  const [open, setOpen] = useState(false)
  const [progress, setProgress] = useState(0)
  useEffect(() => { setOpen(false) }, [route])
  useEffect(() => {
    const f = () => { const max = document.documentElement.scrollHeight - window.innerHeight; setProgress(max > 0 ? window.scrollY / max : 0) }
    f(); window.addEventListener('scroll', f, { passive: true })
    return () => window.removeEventListener('scroll', f)
  }, [route])

  return (
    <>
      <div className="progress" style={{ transform: `scaleX(${progress})` }} />
      <header className={'dock' + (open ? ' open' : '')}>
        <nav aria-label="Main">
          {NAV.map(([id, label, Icon], i) => (
            <a key={id} href={'#' + id} className={route === id ? 'on' : ''} aria-current={route === id ? 'page' : undefined} style={{ '--i': i }}>
              <Icon size={19} /><span>{t(label)}</span>
            </a>
          ))}
        </nav>
        <div className="tools">
          <button onClick={() => setLang(lang === 'km' ? 'en' : 'km')} aria-label="Language">{lang === 'km' ? 'EN' : 'ខ្មែរ'}</button>
          <button onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-label="Theme">{theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}</button>
          <button className={snow === 'on' ? 'active' : ''} onClick={() => setSnow(snow === 'on' ? 'off' : 'on')} aria-label="Floating images" aria-pressed={snow === 'on'}><Snowflake size={18} /></button>
          <button className="burger" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>{open ? <X size={20} /> : <Menu size={20} />}</button>
          <a href="#home" className="logo" aria-label="Home"><b>V</b></a>
        </div>
      </header>
    </>
  )
}
