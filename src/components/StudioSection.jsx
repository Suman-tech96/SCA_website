import { useState } from 'react'
import { STUDIO_FEATURE } from '../data/siteData'

function StudioSection({ onOpenQuote }) {
  const [activeVideo, setActiveVideo] = useState(STUDIO_FEATURE.sampleVideos[0])
  const [isPreviewOpen, setIsPreviewOpen] = useState(false)

  return (
    <section className="studio-section" id="studio">
      <div className="container studio-layout">
        <div className="studio-video-column">
          <div
            className="featured-video-card"
            role="button"
            tabIndex={0}
            aria-label={`Play ${STUDIO_FEATURE.featuredLabel}`}
            onClick={() => setIsPreviewOpen(true)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                setIsPreviewOpen(true)
              }
            }}
          >
            <span className="play-button-circle" aria-hidden="true">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor">
                <polygon points="7 4 20 12 7 20 7 4" />
              </svg>
            </span>
            <p className="featured-video-label">{STUDIO_FEATURE.featuredLabel}</p>
          </div>
        </div>

        <div className="studio-info-column">
          <h2>{STUDIO_FEATURE.heading}</h2>
          <p>{STUDIO_FEATURE.description}</p>
          <button
            type="button"
            className="btn-studio-cta"
            onClick={() => onOpenQuote('Studio / Video Editing Quote')}
          >
            {STUDIO_FEATURE.ctaLabel}
          </button>
        </div>
      </div>

      {isPreviewOpen && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="studio-modal-title"
          onClick={() => setIsPreviewOpen(false)}
        >
          <div className="modal-card modal-dark" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <span className="modal-badge modal-badge-purple">
                  {activeVideo.category} · {activeVideo.duration}
                </span>
                <h3 id="studio-modal-title">{activeVideo.title}</h3>
              </div>
              <button
                type="button"
                className="modal-close"
                aria-label="Close video preview"
                onClick={() => setIsPreviewOpen(false)}
              >
                ×
              </button>
            </div>

            <div className="video-embed-placeholder">
              <p>YouTube Embed Placeholder</p>
              <span>
                Connect your YouTube video URL or channel playlist ID here when adding media.
              </span>
            </div>

            <div className="video-playlist-pills">
              {STUDIO_FEATURE.sampleVideos.map((vid) => (
                <button
                  key={vid.id}
                  type="button"
                  className={`playlist-pill ${activeVideo.id === vid.id ? 'is-active' : ''}`}
                  onClick={() => setActiveVideo(vid)}
                >
                  {vid.title}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

export default StudioSection
