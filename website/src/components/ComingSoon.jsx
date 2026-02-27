import { ArrowLeft, ArrowRight } from 'lucide-react'
import '../styles/coming-soon.css'

/**
 * Reusable Coming Soon section used by sub-pages.
 * Props:
 *   overline      — small eyebrow label (e.g. "Community Events")
 *   lines         — array of { text, style } for the headline
 *                   style: 'light' | 'bold' | 'accent'
 *   description   — body paragraph copy
 *   statusItems   — bullet list of what's being built (array of strings)
 */
export default function ComingSoon({ overline, lines, description, statusItems }) {
  return (
    <section className="coming-soon" aria-label={overline}>
      <div className="coming-soon__inner">

        {/* ── Left ────────────────────────────────────── */}
        <div className="coming-soon__left">

          <span className="coming-soon__overline">{overline}</span>

          <h1 className="coming-soon__headline">
            {lines.map(({ text, style }, i) => (
              <span key={i} className={`coming-soon__line--${style}`}>{text}</span>
            ))}
          </h1>

          <div className="coming-soon__body">
            <p className="coming-soon__desc">{description}</p>
          </div>

          <div className="coming-soon__actions">
            <a href="/" className="coming-soon__btn-back">
              <ArrowLeft size={15} strokeWidth={1.75} />
              Back to Foundation
            </a>
            <a href="#pillars" className="coming-soon__btn-primary" onClick={() => window.location.href = '/#pillars'}>
              Explore Our Mission
              <ArrowRight size={15} strokeWidth={2} />
            </a>
          </div>

        </div>

        {/* ── Right — status card ──────────────────────── */}
        <div className="coming-soon__right">
          <div className="coming-soon__card">

            <span className="coming-soon__card-label">Page Status</span>

            <div className="coming-soon__card-status">
              <span className="coming-soon__status-dot" aria-hidden="true" />
              <span className="coming-soon__status-text">In Development</span>
            </div>

            <div className="coming-soon__card-divider" />

            <ul className="coming-soon__card-items">
              {statusItems.map((item, i) => (
                <li key={i} className="coming-soon__card-item">{item}</li>
              ))}
            </ul>

            <p className="coming-soon__card-note">
              We are committed to launching this section as our initiatives
              grow. Check back soon for updates.
            </p>

          </div>
        </div>

      </div>
    </section>
  )
}
