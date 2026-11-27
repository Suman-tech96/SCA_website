import { useState } from 'react'

function EnquiryModal({ topic, onClose }) {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [interest, setInterest] = useState(topic || 'General Enquiry')
  const [message, setMessage] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="enquiry-modal-title"
      onClick={onClose}
    >
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <span className="modal-badge">Sabira Computer Academy &amp; Studio</span>
            <h3 id="enquiry-modal-title">Enquire / Get a Quote</h3>
          </div>
          <button
            type="button"
            className="modal-close"
            aria-label="Close enquiry form"
            onClick={onClose}
          >
            ×
          </button>
        </div>

        {submitted ? (
          <div className="enquiry-success">
            <p>
              Thanks, <strong>{name || 'there'}</strong>! Your enquiry for{' '}
              <strong>{interest}</strong> has been captured in this frontend preview.
            </p>
            <button type="button" className="btn-primary-blue" onClick={onClose}>
              Done
            </button>
          </div>
        ) : (
          <form className="enquiry-form" onSubmit={handleSubmit}>
            <label>
              <span>Your Name</span>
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
              <span>Interested In</span>
              <input
                type="text"
                value={interest}
                onChange={(e) => setInterest(e.target.value)}
              />
            </label>

            <label>
              <span>Message (Optional)</span>
              <textarea
                rows="3"
                placeholder="Tell us about the course or video project..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
            </label>

            <div className="modal-footer">
              <button type="button" className="btn-secondary-ghost" onClick={onClose}>
                Cancel
              </button>
              <button type="submit" className="btn-primary-blue">
                Submit Enquiry
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  )
}

export default EnquiryModal
