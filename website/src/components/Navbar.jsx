import { useState, useEffect } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import '../styles/navbar.css'

const NAVBAR_H = 64

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [isDark, setIsDark] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 48)
      const darkEls = document.querySelectorAll('[data-navbar-dark]')
      setIsDark([...darkEls].some(el => {
        const r = el.getBoundingClientRect()
        return r.top <= NAVBAR_H && r.bottom > NAVBAR_H
      }))
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  // Close menu when clicking outside
  useEffect(() => {
    if (!menuOpen) return

    const handleClickOutside = (e) => {
      // If the click is not inside the closest nav element, close menu
      if (!e.target.closest('.navbar')) {
        setMenuOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    // Touch event for mobile/iPad
    document.addEventListener('touchstart', handleClickOutside)

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('touchstart', handleClickOutside)
    }
  }, [menuOpen])

  const links = [
    { label: 'Our Mission', to: '/mission' },
    { label: 'Events', to: '/events' },
    { label: 'Civic', to: '/civic' },
    { label: 'Art Center', href: '/art', external: true },
  ]

  const ctaClass = ({ isActive }) => isActive ? 'navbar__cta active' : 'navbar__cta'

  return (
    <header>
      <nav className={['navbar', scrolled && 'navbar--scrolled', isDark && 'navbar--dark'].filter(Boolean).join(' ')}>
        <div className="navbar__inner">
          <Link to="/" className="navbar__logo" aria-label="Royersford Community Foundation — Home">
            <span className="navbar__wordmark">
              <span className="navbar__wordmark-main">Royersford</span>
              <span className="navbar__wordmark-sub">Community Foundation</span>
            </span>
          </Link>

          <ul className="navbar__links" role="list">
            {links.map(l => (
              <li key={l.label}>
                {l.external
                  ? <a href={l.href}>{l.label}</a>
                  : <NavLink to={l.to}>{l.label}</NavLink>
                }
              </li>
            ))}
            <li>
              <NavLink to="/donate" className={ctaClass}>
                Support the Foundation
              </NavLink>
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
              {l.external
                ? <a href={l.href} onClick={() => setMenuOpen(false)}>{l.label}</a>
                : <NavLink to={l.to} onClick={() => setMenuOpen(false)}>{l.label}</NavLink>
              }
            </li>
          ))}
          <li>
            <NavLink to="/donate" className={ctaClass} onClick={() => setMenuOpen(false)}>
              Support the Foundation
            </NavLink>
          </li>
        </ul>
      </nav>
    </header>
  )
}
