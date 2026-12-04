import { useEffect, useState } from 'react'
import Snow from './components/Snow/Snow.jsx'
import Dock from './components/Dock/Dock.jsx'
import Home from './pages/Home/Home.jsx'
import About from './pages/About/About.jsx'
import Experience from './pages/Experience/Experience.jsx'
import Skills from './pages/Skills/Skills.jsx'
import Projects from './pages/Projects/Projects.jsx'
import Community from './pages/Community/Community.jsx'
import Contact from './pages/Contact/Contact.jsx'
import { LangContext, useStored } from './lib/lang.js'
import { me } from './data/data.js'

const PAGES = { home: Home, about: About, experience: Experience, skills: Skills, projects: Projects, community: Community, contact: Contact }
const read = () => { const r = location.hash.slice(1); return PAGES[r] ? r : 'home' }

export default function App() {
  const [route, setRoute] = useState(read)
  const [lang, setLang] = useStored('lang', 'km')
  const [theme, setTheme] = useStored('theme', 'dark')
  const [snow, setSnow] = useStored('snow', 'on')

  useEffect(() => {
    const f = () => { setRoute(read()); window.scrollTo({ top: 0, behavior: 'instant' }) }
    window.addEventListener('hashchange', f)
    return () => window.removeEventListener('hashchange', f)
  }, [])
  useEffect(() => { document.documentElement.dataset.theme = theme; document.documentElement.lang = lang }, [theme, lang])

  const t = (v) => (Array.isArray(v) ? v[lang === 'km' ? 0 : 1] : v)
  const Page = PAGES[route]
  return (
    <LangContext.Provider value={{ lang, t }}>
      <div className="bg" aria-hidden="true"><i /><i /><i /></div>
      {snow === 'on' && <Snow />}
      <Dock snow={snow} setSnow={setSnow} route={route} lang={lang} setLang={setLang} theme={theme} setTheme={setTheme} />
      <div className="view" key={route}><Page /></div>
      <footer className="foot">© 2026 {t(me.name)} · {t(me.mission)}</footer>
    </LangContext.Provider>
  )
}
