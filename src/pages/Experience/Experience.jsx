import PageHead from '../../components/PageHead/PageHead.jsx'
import Timeline from '../../components/Timeline/Timeline.jsx'
import { experience } from '../../data/data.js'
import { useLang } from '../../lib/lang.js'
import { useReveal } from '../../lib/effects.js'

export default function Experience() {
  const { t } = useLang()
  const ref = useReveal()
  return (
    <main className="page exp" ref={ref}>
      <PageHead kicker={t(['ដំណើរការងារ', 'Career journey'])} title={t(['បទពិសោធន៍', 'Experience'])} lead={t(['ការបង្រៀន ជំនួយ IT ក្នុងសាលា និងរដ្ឋបាល។', 'Teaching, school IT support and administration.'])} />
      <Timeline items={experience} />
    </main>
  )
}
