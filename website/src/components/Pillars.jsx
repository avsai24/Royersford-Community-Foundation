import { Calendar, Landmark, Palette, ArrowRight } from 'lucide-react'
import '../styles/pillars.css'

const PILLARS = [
  {
    number: '01',
    icon: Calendar,
    title: 'Community Events',
    description:
      'We bring Royersford to life through local parades, seasonal celebrations, cultural festivals, and neighborhood gatherings that unite residents and forge lasting bonds.',
    linkLabel: 'View Events',
    href: '#events',
  },
  {
    number: '02',
    icon: Landmark,
    title: 'Civic Improvements',
    description:
      'From park revitalization to public space enhancements, we invest in the physical character of our borough — creating an environment every resident is proud to call home.',
    linkLabel: 'Our Projects',
    href: '#civic',
  },
  {
    number: '03',
    icon: Palette,
    title: 'Public Art',
    description:
      'Art belongs to everyone. We champion installations, exhibitions, and cultural programming that make the arts accessible to every member of the Royersford community.',
    linkLabel: 'Visit Art Center',
    href: '/art',
  },
]

export default function Pillars() {
  return (
    <section className="pillars" id="pillars" aria-labelledby="pillars-heading">
      <div className="container">

        <header className="pillars__header">
          <span className="section-label">Our Mission</span>
          <h2 className="pillars__title" id="pillars-heading">
            Three Pillars <em>of</em><br />Community Excellence
          </h2>
        </header>

        <div className="pillars__grid" role="list">
          {PILLARS.map(({ number, icon: Icon, title, description, linkLabel, href }) => (
            <article className="pillar-card" key={number} role="listitem">
              <span className="pillar-card__number">{number}</span>

              <div className="pillar-card__icon" aria-hidden="true">
                <Icon size={22} strokeWidth={1.75} />
              </div>

              <div className="pillar-card__body">
                <h3 className="pillar-card__title">{title}</h3>
                <p className="pillar-card__desc">{description}</p>
              </div>

              <a href={href} className="pillar-card__link">
                {linkLabel}
                <ArrowRight size={14} strokeWidth={2} />
              </a>
            </article>
          ))}
        </div>

      </div>
    </section>
  )
}
