import { ArrowUpRight } from 'lucide-react'
import '../styles/footer.css'

const NAV_GROUPS = [
  {
    label: 'Foundation',
    links: [
      { label: 'Our Mission',        href: '#pillars'  },
      { label: 'Community Events',   href: '#events'   },
      { label: 'Civic Improvements', href: '#civic'    },
      { label: 'Public Art',         href: '/art'      },
    ],
  },
  {
    label: 'Connect',
    links: [
      { label: 'Get Involved',  href: '#contact'  },
      { label: 'Art Center',    href: '/art',      external: true },
      { label: 'Royersford Borough', href: 'https://www.royersfordborough.org', external: true },
    ],
  },
]

const year = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="container">

        <div className="footer__top">
          {/* Brand */}
          <div className="footer__brand">
            <img src="/logo.png" alt="Royersford Community Foundation" className="footer__logo" />
            <p className="footer__tagline">
              "Strengthening the borough,<br />one pillar at a time."
            </p>
            <span className="footer__status">
              <span className="footer__status-dot" aria-hidden="true" />
              501(c)(3) Nonprofit · Royersford, PA
            </span>
          </div>

          {/* Nav groups */}
          {NAV_GROUPS.map(group => (
            <nav key={group.label} className="footer__nav-group" aria-label={group.label}>
              <span className="footer__nav-label">{group.label}</span>
              <ul className="footer__nav-list" role="list">
                {group.links.map(link => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    >
                      {link.label}
                      {link.external && <ArrowUpRight size={11} strokeWidth={2} />}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="footer__bottom">
          <p className="footer__copyright">
            © {year} Royersford Community Foundation. All rights reserved.
          </p>
          <ul className="footer__legal" role="list">
            <li><a href="#">Privacy Policy</a></li>
            <li><a href="#">Terms of Use</a></li>
          </ul>
        </div>

      </div>
    </footer>
  )
}
