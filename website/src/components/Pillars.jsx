import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Calendar, Landmark, ArrowRight } from 'lucide-react'
import '../styles/pillars.css'

/* Standard left-column cards */
const STANDARD_PILLARS = [
  {
    number: '01',
    icon: Calendar,
    title: 'Community Events',
    description:
      'We bring Royersford to life through local parades, seasonal celebrations, cultural festivals, and neighborhood gatherings that unite residents and forge lasting bonds.',
    linkLabel: 'View Events',
    href: '/events',
  },
  {
    number: '02',
    icon: Landmark,
    title: 'Civic Improvements',
    description:
      'From park revitalization to public space enhancements, we invest in the physical character of our borough — creating an environment every resident is proud to call home.',
    linkLabel: 'Our Projects',
    href: '/civic',
  },
]

function StandardCard({ number, icon: Icon, title, description, linkLabel, href }) {
  return (
    <article className="pillar-card">
      <div className="pillar-card__header">
        <span className="pillar-card__number">{number}</span>
        <div className="pillar-card__icon" aria-hidden="true">
          <Icon size={20} strokeWidth={1.75} />
        </div>
      </div>

      <div className="pillar-card__body">
        <h3 className="pillar-card__title">{title}</h3>
        <p className="pillar-card__desc">{description}</p>
      </div>

      <div className="pillar-card__footer">
        <span className="pillar-card__badge">Coming Soon</span>
        <Link to={href} className="pillar-card__link">
          {linkLabel}
          <ArrowRight size={14} strokeWidth={2} />
        </Link>
      </div>
    </article>
  )
}

function FeaturedArtCard() {
  const [imgError, setImgError] = useState(false)

  return (
    <article className="pillar-card pillar-card--featured">
      <span className="pillar-card__number">03</span>

      {/* RACA logo — prominently displayed in a showcase panel */}
      <div className="pillar-card__logo-showcase">
        {imgError ? (
          /* Graceful fallback if logo file not yet added */
          <div className="pillar-card__logo-fallback" aria-label="Royersford Community Art Center">
            <span className="pillar-card__logo-fallback-text">RCAC</span>
            <span className="pillar-card__logo-fallback-sub">Royersford Community Art Center</span>
          </div>
        ) : (
          <img
            src="/images/rcac-logo-color.png"
            alt="Royersford Community Art Center"
            className="pillar-card__raca-logo"
            onError={() => setImgError(true)}
          />
        )}
      </div>

      {/* Text content */}
      <span className="pillar-card__initiative">A Foundation Initiative</span>

      <h3 className="pillar-card__title">Public Art</h3>
      <p className="pillar-card__desc">
        Art belongs to everyone. We champion installations, exhibitions, and
        cultural programming that make the arts accessible to every member
        of the Royersford community.
      </p>

      <a href="/art" className="pillar-card__cta">
        Visit Art Center
        <ArrowRight size={15} strokeWidth={2} />
      </a>
    </article>
  )
}

export default function Pillars() {
  return (
    <section className="pillars" id="pillars" aria-labelledby="pillars-heading" data-navbar-dark>
      <div className="container">

        <header className="pillars__header">
          <span className="section-label">Our Mission</span>
          <h2 className="pillars__title" id="pillars-heading">
            Three Pillars <em>of</em><br />Community Excellence
          </h2>
        </header>

        <div className="pillars__grid" role="list">
          {STANDARD_PILLARS.map(pillar => (
            <StandardCard key={pillar.number} {...pillar} />
          ))}
          <FeaturedArtCard />
        </div>

      </div>
    </section>
  )
}
