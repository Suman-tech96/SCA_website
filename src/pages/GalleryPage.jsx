import { useState } from 'react'
import { GALLERY_ITEMS } from '../data/siteData'

const GALLERY_FILTERS = ['All', 'Computer Lab', 'Creative Studio', 'Events']

function GalleryPage() {
  const [filter, setFilter] = useState('All')
  const [activeItem, setActiveItem] = useState(null)

  const filteredItems =
    filter === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === filter)

  return (
    <div className="page-wrapper">
      <section className="page-banner page-banner-academy">
        <div className="container">
          <span className="page-eyebrow">Gallery</span>
          <h1>Inside Our Labs, Events &amp; Creative Studio</h1>
          <p>
            A look at our computer lab sessions, annual events, wedding films, and shoot days.
          </p>
        </div>
      </section>

      <section className="gallery-page-section">
        <div className="container">
          <div className="category-tabs" role="tablist" aria-label="Gallery categories">
            {GALLERY_FILTERS.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={filter === category}
                className={`category-tab ${filter === category ? 'is-active' : ''}`}
                onClick={() => setFilter(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="gallery-full-grid">
            {filteredItems.map((item) => (
              <button
                key={item.id}
                type="button"
                className="gallery-full-tile"
                style={{ backgroundColor: item.bg }}
                onClick={() => setActiveItem(item)}
              >
                <span className="gallery-tile-cat">{item.category}</span>
                <strong>{item.label}</strong>
              </button>
            ))}
          </div>
        </div>
      </section>

      {activeItem && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={() => setActiveItem(null)}
        >
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <span className="modal-badge">{activeItem.category}</span>
                <h3>{activeItem.label}</h3>
              </div>
              <button
                type="button"
                className="modal-close"
                aria-label="Close photo preview"
                onClick={() => setActiveItem(null)}
              >
                ×
              </button>
            </div>
            <div
              className="gallery-modal-item"
              style={{ backgroundColor: activeItem.bg, height: '240px' }}
            >
              <span>Photo placeholder for {activeItem.label}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default GalleryPage
