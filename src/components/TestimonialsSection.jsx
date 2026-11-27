import { TESTIMONIALS } from '../data/siteData'

function TestimonialsSection() {
  return (
    <section className="testimonials-section" aria-label="Reviews">
      <div className="container">
        <div className="testimonials-grid">
          {TESTIMONIALS.map((placeholder, idx) => (
            <div key={idx} className="testimonial-placeholder-card">
              <p>{placeholder}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default TestimonialsSection
