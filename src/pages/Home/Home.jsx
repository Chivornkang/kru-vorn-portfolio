import Hero from './sections/Hero.jsx'
import AboutPreview from './sections/AboutPreview.jsx'
import ExperiencePreview from './sections/ExperiencePreview.jsx'
import SkillsPreview from './sections/SkillsPreview.jsx'
import ProjectsPreview from './sections/ProjectsPreview.jsx'
import CommunityPreview from './sections/CommunityPreview.jsx'
import ContactPreview from './sections/ContactPreview.jsx'
import { useReveal } from '../../lib/effects.js'
import './Home.css'

export default function Home() {
  const ref = useReveal()
  return (
    <main className="page home" ref={ref}>
      <Hero />
      <AboutPreview />
      <ExperiencePreview />
      <SkillsPreview />
      <ProjectsPreview />
      <CommunityPreview />
      <ContactPreview />
    </main>
  )
}
