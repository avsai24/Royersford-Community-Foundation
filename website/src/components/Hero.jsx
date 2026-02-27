import { ArrowRight, ChevronDown } from 'lucide-react'
import '../styles/hero.css'

export default function Hero() {
  return (
    <section className="hero" aria-label="Hero">
      <div className="hero__inner">

        {/* ── Left content ─────────────────────────────── */}
        <div className="hero__left">

          <span className="hero__overline">
            Royersford · Pennsylvania · 501(c)(3)
          </span>

          <h1 className="hero__headline">
            <span className="hero__line hero__line--light">Building</span>
            <span className="hero__line hero__line--bold">Community</span>
            <span className="hero__line hero__line--accent">Together.</span>
          </h1>

          <p className="hero__sub">
            A nonprofit foundation dedicated to strengthening the borough through
            community events, civic improvements, and publicly accessible art
            for every resident of Royersford.
          </p>

          <div className="hero__actions">
            <a href="#pillars" className="hero__btn-primary">
              Discover Our Mission
              <ArrowRight size={16} strokeWidth={2} />
            </a>
            <a href="/art" className="hero__btn-secondary">
              Visit Art Center
              <ArrowRight size={15} strokeWidth={1.75} />
            </a>
          </div>

          <div className="hero__meta">
            <div className="hero__meta-item">
              <span className="hero__meta-label">Founded</span>
              <span className="hero__meta-value">Royersford</span>
            </div>
            <div className="hero__meta-divider" aria-hidden="true" />
            <div className="hero__meta-item">
              <span className="hero__meta-label">Pillars</span>
              <span className="hero__meta-value">Three</span>
            </div>
            <div className="hero__meta-divider" aria-hidden="true" />
            <div className="hero__meta-item">
              <span className="hero__meta-label">Status</span>
              <span className="hero__meta-value">Active</span>
            </div>
          </div>
        </div>

        {/* ── Right decorative ring ─────────────────────── */}
        <div className="hero__right" aria-hidden="true">
          <div className="hero__ring">
            <img
              src="/logo.png"
              alt=""
              className="hero__ring-logo"
            />
          </div>
        </div>
      </div>

      {/* ── Scroll indicator ──────────────────────────── */}
      <div className="hero__scroll" aria-hidden="true">
        <div className="hero__scroll-line" />
        <span className="hero__scroll-label">Scroll</span>
      </div>
    </section>
  )
}
