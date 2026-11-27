import { GALLERY_ITEMS } from '../data/siteData'
import { useRouter } from '../routerContext'

function GallerySection() {
  const { navigate } = useRouter()
  const previewItems = GALLERY_ITEMS.slice(0, 4)

  return (
    <section className="gallery-section" id="gallery">
      <div className="container">
        <h2 className="section-heading">Gallery preview</h2>

        <div className="gallery-grid">
          {previewItems.map((item) => (
            <button
              key={item.id}
              type="button"
              className="gallery-tile"
              style={{ backgroundColor: item.bg }}
              onClick={() => navigate('/gallery')}
            >
              <span>{item.label}</span>
            </button>
          ))}
        </div>

        <div className="gallery-cta-wrap">
          <button
            type="button"
            className="btn-primary-blue"
            onClick={() => navigate('/gallery')}
          >
            Open full gallery
          </button>
        </div>
      </div>
    </section>
  )
}

export default GallerySection
