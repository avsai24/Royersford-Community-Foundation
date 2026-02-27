import { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'
import '../styles/navbar.css'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  const links = [
    { label: 'Our Mission', href: '#pillars' },
    { label: 'Events',      href: '#events'  },
    { label: 'Art Center',  href: '/art'     },
  ]

  return (
    <header>
      <nav className={`navbar${scrolled ? ' navbar--scrolled' : ''}`}>
        <div className="navbar__inner">
          <a href="/" className="navbar__logo" aria-label="Royersford Community Foundation — Home">
            <span className="navbar__wordmark">
              <span className="navbar__wordmark-main">Royersford</span>
              <span className="navbar__wordmark-sub">Community Foundation</span>
            </span>
          </a>

          <ul className="navbar__links" role="list">
            {links.map(l => (
              <li key={l.label}>
                <a href={l.href}>{l.label}</a>
              </li>
            ))}
            <li>
              <a href="#contact" className="navbar__cta">Get Involved</a>
            </li>
          </ul>

          <button
            className="navbar__hamburger"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(o => !o)}
          >
            {menuOpen ? <X size={22} strokeWidth={1.75} /> : <Menu size={22} strokeWidth={1.75} />}
          </button>
        </div>

        {/* Mobile drawer */}
        <ul className={`navbar__drawer${menuOpen ? ' is-open' : ''}`} role="list">
          {links.map(l => (
            <li key={l.label}>
              <a href={l.href} onClick={() => setMenuOpen(false)}>{l.label}</a>
            </li>
          ))}
          <li>
            <a href="#contact" className="navbar__cta" onClick={() => setMenuOpen(false)}>
              Get Involved
            </a>
          </li>
        </ul>
      </nav>
    </header>
  )
}
