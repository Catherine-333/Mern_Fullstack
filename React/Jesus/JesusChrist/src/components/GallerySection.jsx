import { useState } from 'react'
import { GALLERY_ITEMS } from '../data/media'

export default function GallerySection() {
  const [activeArt, setActiveArt] = useState(null)

  return (
    <section className="gallery-section section-wrap" id="gallery">
      <div className="gallery-heading">
        <div>
          <span className="eyebrow">புனித ஓவியங்கள் & வசனக் காட்சியகம்</span>
          <h2>
            படங்களுடன் வசன தரிசனம்.
            <br />
            <em>கண்ணால் காணும் நம்பிக்கை.</em>
          </h2>
        </div>
        <p>
          ஒவ்வொரு காட்சியையும் சொடுக்கி முழு அளவில் பார்க்கலாம்; அதனுடன் இணைந்த
          வேதாகம அதிகாரத்தையும் விளக்கத்தையும் வாசிக்கலாம்.
        </p>
      </div>

      <div className="gallery-grid">
        {GALLERY_ITEMS.map((item) => (
          <button
            type="button"
            className="gallery-card"
            key={item.id}
            onClick={() => setActiveArt(item)}
          >
            <div className="gallery-thumb">
              <img src={item.image} alt={item.title} loading="lazy" />
              <span className="gallery-zoom">முழுக் காட்சி ↗</span>
            </div>
            <div className="gallery-meta">
              <span className="ref-badge">{item.reference}</span>
              <h3>{item.title}</h3>
              <p>{item.caption}</p>
            </div>
          </button>
        ))}
      </div>

      {activeArt && (
        <div
          className="lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={activeArt.title}
          onClick={() => setActiveArt(null)}
        >
          <div
            className="lightbox-dialog"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="lightbox-close"
              aria-label="காட்சியை மூடு"
              onClick={() => setActiveArt(null)}
            >
              ✕
            </button>
            <img src={activeArt.image} alt={activeArt.title} />
            <div className="lightbox-caption">
              <span className="ref-badge ref-badge--gold">
                {activeArt.reference}
              </span>
              <h3>{activeArt.title}</h3>
              <p>{activeArt.caption}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
