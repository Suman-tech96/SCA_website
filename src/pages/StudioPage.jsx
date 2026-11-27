import StudioSection from '../components/StudioSection'
import { STUDIO_FEATURE, STUDIO_SERVICES } from '../data/siteData'

function StudioPage({ onOpenEnquiry }) {
  return (
    <div className="page-wrapper">
      <section className="page-banner page-banner-studio">
        <div className="container">
          <span className="page-eyebrow page-eyebrow-purple">Creative Studio</span>
          <h1>YouTube Entertainment, Event Films &amp; Pro Editing</h1>
          <p>
            From weekly YouTube entertainment to wedding films, reels, and before-and-after
            color grading — crafted by our in-house studio team.
          </p>
        </div>
      </section>

      <StudioSection onOpenQuote={onOpenEnquiry} />

      <section className="studio-catalog-section">
        <div className="container">
          <h2 className="section-heading">Recent Video &amp; Editing Showcases</h2>
          <div className="studio-videos-grid">
            {STUDIO_FEATURE.sampleVideos.map((video) => (
              <article key={video.id} className="studio-video-tile">
                <div className="studio-tile-thumb">
                  <span className="studio-duration-badge">{video.duration}</span>
                  <span>YouTube / Video Preview</span>
                </div>
                <div className="studio-tile-body">
                  <span className="studio-tile-category">{video.category}</span>
                  <h3>{video.title}</h3>
                  <p>{video.summary}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="why-choose-section">
        <div className="container">
          <h2 className="section-heading">Studio Services</h2>
          <div className="studio-services-grid">
            {STUDIO_SERVICES.map((service) => (
              <article key={service.title} className="highlight-card">
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default StudioPage
