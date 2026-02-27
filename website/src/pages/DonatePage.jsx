import { useState } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import '../styles/donate.css'

const INITIAL_FORM = { name: '', email: '', phone: '', message: '' }

export default function DonatePage() {
  const [form, setForm]           = useState(INITIAL_FORM)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError]         = useState('')

  function handleChange(e) {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
    if (error) setError('')
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setError('Please complete all required fields before submitting.')
      return
    }
    setSubmitted(true)
  }

  return (
    <>
      <Navbar />
      <main>
        <section className="donate" aria-labelledby="donate-heading">
          <div className="container">
            <div className="donate__layout">

              {/* ── Info sidebar ─────────────────────────────── */}
              <div className="donate__info">
                <span className="section-label">Support the Foundation</span>
                <h1 className="donate__title" id="donate-heading">
                  Invest in<br />
                  <em>Royersford.</em>
                </h1>
                <p className="donate__desc">
                  As a 501(c)(3) nonprofit, the Royersford Community Foundation
                  depends entirely on the generosity of residents, local businesses,
                  and civic partners. Your support directly powers community events,
                  civic improvements, and publicly accessible art for every resident
                  of the borough.
                </p>
                <ul className="donate__trust" role="list">
                  <li>
                    <span className="donate__trust-dot" aria-hidden="true" />
                    501(c)(3) nonprofit — all contributions are tax-deductible
                  </li>
                  <li>
                    <span className="donate__trust-dot" aria-hidden="true" />
                    Corporate &amp; business sponsorship opportunities available
                  </li>
                  <li>
                    <span className="donate__trust-dot" aria-hidden="true" />
                    Volunteer &amp; in-kind contributions are welcome
                  </li>
                </ul>
              </div>

              {/* ── Form panel ───────────────────────────────── */}
              <div className="donate__panel">
                {submitted ? (
                  <div className="donate__success">
                    <span className="donate__success-icon" aria-hidden="true">✓</span>
                    <h2 className="donate__success-title">Message received.</h2>
                    <p className="donate__success-desc">
                      Thank you for reaching out to the Royersford Community Foundation.
                      A member of our board will be in touch with you shortly.
                    </p>
                    <button
                      className="donate__reset"
                      onClick={() => { setForm(INITIAL_FORM); setSubmitted(false) }}
                    >
                      Send another message
                    </button>
                  </div>
                ) : (
                  <form className="donate__form" onSubmit={handleSubmit} noValidate>

                    {/* Full Name */}
                    <div className="form-field">
                      <label className="form-label" htmlFor="donate-name">
                        Full Name <span className="form-label-required" aria-hidden="true">*</span>
                      </label>
                      <input
                        id="donate-name"
                        name="name"
                        type="text"
                        className="form-input"
                        placeholder="Jane Smith"
                        value={form.name}
                        onChange={handleChange}
                        autoComplete="name"
                        required
                      />
                    </div>

                    {/* Email + Phone side by side */}
                    <div className="form-row--2col">
                      <div className="form-field">
                        <label className="form-label" htmlFor="donate-email">
                          Email <span className="form-label-required" aria-hidden="true">*</span>
                        </label>
                        <input
                          id="donate-email"
                          name="email"
                          type="email"
                          className="form-input"
                          placeholder="jane@example.com"
                          value={form.email}
                          onChange={handleChange}
                          autoComplete="email"
                          required
                        />
                      </div>
                      <div className="form-field">
                        <label className="form-label" htmlFor="donate-phone">
                          Phone Number
                        </label>
                        <input
                          id="donate-phone"
                          name="phone"
                          type="tel"
                          className="form-input"
                          placeholder="(610) 555-0100"
                          value={form.phone}
                          onChange={handleChange}
                          autoComplete="tel"
                        />
                      </div>
                    </div>

                    {/* Message */}
                    <div className="form-field">
                      <label className="form-label" htmlFor="donate-message">
                        Message <span className="form-label-required" aria-hidden="true">*</span>
                      </label>
                      <textarea
                        id="donate-message"
                        name="message"
                        className="form-input form-textarea"
                        placeholder="Tell us how you'd like to support the foundation, ask a question, or introduce yourself…"
                        value={form.message}
                        onChange={handleChange}
                        rows={6}
                        required
                      />
                    </div>

                    {error && (
                      <p className="form-error" role="alert">{error}</p>
                    )}

                    <button type="submit" className="donate__submit">
                      Send Message
                      <svg
                        width="15" height="15"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.25"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <line x1="22" y1="2" x2="11" y2="13" />
                        <polygon points="22 2 15 22 11 13 2 9 22 2" />
                      </svg>
                    </button>

                  </form>
                )}
              </div>

            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
