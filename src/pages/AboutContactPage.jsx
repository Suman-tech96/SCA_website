import { useState } from 'react'
import { ACADEMY_HIGHLIGHTS, SITE_BRAND } from '../data/siteData'
import { api } from '../services/api'

function AboutContactPage() {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [topic, setTopic] = useState('Academy Admission')
  const [message, setMessage] = useState('')
  const [sent, setSent] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSubmitting(true)
    try {
      await api.submitEnquiry({ name, phone, interest: topic, message })
      setSent(true)
    } catch (err) {
      setError(err.message)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="page-wrapper">
      <section className="page-banner page-banner-academy">
        <div className="container">
          <span className="page-eyebrow">About &amp; Contact</span>
          <h1>About {SITE_BRAND.fullName}</h1>
          <p>
            Combining hands-on computer education with professional video production and
            YouTube content creation.
          </p>
        </div>
      </section>

      <section className="about-contact-section">
        <div className="container about-contact-grid">
          <div className="about-column">
            <h2>Our Mission &amp; Infrastructure</h2>
            <p className="about-lead">
              Sabira Computer Academy &amp; Studio is built to bridge practical digital skills
              and modern creative media. Whether you are a student preparing for an office or IT
              career, or a creator/business looking for professional video editing, our team
              supports you with real tools and guidance.
            </p>

            <div className="about-points-list">
              {ACADEMY_HIGHLIGHTS.map((item) => (
                <div key={item.title} className="about-point-item">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              ))}
            </div>

            <div className="contact-info-box">
              <h3>Visit or Reach Us</h3>
              <p>
                <strong>Address:</strong> {SITE_BRAND.address}
              </p>
              <p>
                <strong>Phone:</strong>{' '}
                <a href={`tel:${SITE_BRAND.phones[0]}`}>{SITE_BRAND.phones[0]}</a> /{' '}
                <a href={`tel:${SITE_BRAND.phones[1]}`}>{SITE_BRAND.phones[1]}</a>
              </p>
              <p>
                <strong>Email:</strong>{' '}
                <a href={`mailto:${SITE_BRAND.email}`}>{SITE_BRAND.email}</a>
              </p>
              <p className="contact-hours">{SITE_BRAND.hours}</p>
              <a
                href={SITE_BRAND.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-map-link"
              >
                Open in Google Maps →
              </a>
            </div>
          </div>

          <div className="contact-form-card">
            <h2>Send an Enquiry</h2>
            <p>Ask about upcoming batches, course fees, or studio video editing quotes.</p>

            {sent ? (
              <div className="enquiry-success">
                <p>
                  Thank you, <strong>{name || 'friend'}</strong>! Your message regarding{' '}
                  <strong>{topic}</strong> has been recorded.
                </p>
                <button
                  type="button"
                  className="btn-primary-blue"
                  onClick={() => {
                    setSent(false)
                    setName('')
                    setPhone('')
                    setMessage('')
                  }}
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form className="enquiry-form" onSubmit={handleSubmit}>
                {error && <div className="portal-alert-error">{error}</div>}
                <label>
                  <span>Full Name</span>
                  <input
                    type="text"
                    required
                    placeholder="Enter your full name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </label>

                <label>
                  <span>Phone / WhatsApp</span>
                  <input
                    type="tel"
                    required
                    placeholder="Enter phone number"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                </label>

                <label>
                  <span>Enquiry For</span>
                  <select value={topic} onChange={(e) => setTopic(e.target.value)}>
                    <option value="Academy Admission">Academy Admission</option>
                    <option value="Course Fee & Batch Timings">Course Fee &amp; Batch Timings</option>
                    <option value="YouTube / Video Editing Quote">
                      YouTube / Video Editing Quote
                    </option>
                    <option value="General Question">General Question</option>
                  </select>
                </label>

                <label>
                  <span>Message</span>
                  <textarea
                    rows="4"
                    placeholder="How can we help you?"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                  />
                </label>

                <button type="submit" className="btn-primary-blue" disabled={submitting}>
                  {submitting ? 'Sending...' : 'Submit Message'}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}

export default AboutContactPage
