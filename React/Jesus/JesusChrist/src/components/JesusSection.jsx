import { useState } from 'react'
import { JESUS_ASPECTS } from '../data/revelationData'
import { MEDIA } from '../data/media'

export default function JesusSection() {
  const [activeId, setActiveId] = useState(JESUS_ASPECTS[0].id)
  const activeAspect =
    JESUS_ASPECTS.find((item) => item.id === activeId) || JESUS_ASPECTS[0]

  return (
    <section className="jesus-section section-wrap" id="jesus">
      <div className="jesus-media">
        <div className="jesus-frame">
          <img
            src={MEDIA.jesusRevelation}
            alt="ஏழு பொன் குத்துவிளக்குகளின் நடுவில் மகிமையுடன் தோன்றும் இயேசு கிறிஸ்து"
            loading="lazy"
          />
          <div className="jesus-frame-badge">
            <span>வெளிப்படுத்தின விசேஷம் 1:12–18</span>
            <p>ஏழு பொன் குத்துவிளக்குகளும் ஏழு நட்சத்திரங்களும்</p>
          </div>
        </div>
      </div>

      <div className="jesus-content">
        <span className="eyebrow">இயேசு கிறிஸ்துவின் வெளிப்பாடு</span>
        <h2>
          வெளிப்படுத்தின விசேஷம்:
          <br />
          <em>முழுவதும் இயேசுவைப் பற்றியது.</em>
        </h2>
        <p className="jesus-lead">
          “இயேசு கிறிஸ்துவின் வெளிப்படுத்தல்” என்ற வார்த்தையுடனேயே இந்த நூல் தொடங்குகிறது
          (வெளி. 1:1). கீழே உள்ள ஒவ்வொரு தலைப்பையும் அழுத்தி இயேசுவைக் குறித்த
          அதிகாரத்தையும் முழு வசனத்தையும் வாசியுங்கள்:
        </p>

        <div className="aspect-tabs" role="tablist" aria-label="இயேசுவின் நாமங்கள்">
          {JESUS_ASPECTS.map((aspect, idx) => {
            const isSelected = aspect.id === activeId
            return (
              <button
                key={aspect.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                className={
                  isSelected ? 'aspect-tab aspect-tab--active' : 'aspect-tab'
                }
                onClick={() => setActiveId(aspect.id)}
              >
                <span className="aspect-tab-num">0{idx + 1}</span>
                <span>{aspect.title}</span>
              </button>
            )
          })}
        </div>

        <article className="aspect-panel" role="tabpanel">
          <div className="aspect-panel-head">
            <span className="ref-badge">{activeAspect.reference}</span>
            <h3>{activeAspect.title}</h3>
          </div>
          <blockquote className="tamil-scripture">
            “{activeAspect.verse}”
          </blockquote>
          <p className="aspect-insight">{activeAspect.insight}</p>
        </article>
      </div>
    </section>
  )
}
