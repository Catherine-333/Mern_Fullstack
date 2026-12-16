import { useState } from 'react'
import { READING_SECTIONS } from '../data/revelationData'

export default function ReadingGuideSection() {
  const [openId, setOpenId] = useState(READING_SECTIONS[0].id)

  const toggleItem = (id) => {
    setOpenId((prev) => (prev === id ? null : id))
  }

  return (
    <section className="reading-section section-wrap" id="reading">
      <div className="reading-heading">
        <div>
          <span className="eyebrow">22 அதிகாரங்களின் முழு வழிகாட்டி</span>
          <h2>
            அதிகாரம் 1 முதல் 22 வரை.
            <br />
            <em>ஒரு நம்பிக்கையின் பயணம்.</em>
          </h2>
        </div>
        <p>
          ஒவ்வொரு பகுதியையும் சொடுக்கி, அதிலுள்ள ஒவ்வொரு அதிகாரத்தின் சுருக்கத்தையும்
          முக்கிய வசனக் குறிப்புகளையும் விரிவாகப் பாருங்கள்.
        </p>
      </div>

      <div className="reading-list">
        {READING_SECTIONS.map((item) => {
          const isOpen = openId === item.id
          return (
            <article
              className={
                isOpen ? 'reading-item reading-item--open' : 'reading-item'
              }
              key={item.id}
            >
              <button
                type="button"
                className="reading-trigger"
                aria-expanded={isOpen}
                onClick={() => toggleItem(item.id)}
              >
                <span className="reading-number">{item.number}</span>
                <span className="reading-chapters">{item.chapters}</span>
                <div className="reading-title-group">
                  <h3>{item.title}</h3>
                  <span className="reading-keyref">{item.keyRef}</span>
                </div>
                <span className="reading-symbol" aria-hidden="true">
                  {isOpen ? '−' : '+'}
                </span>
              </button>

              {isOpen && (
                <div className="reading-drawer">
                  <p className="reading-summary">{item.summary}</p>
                  <div className="chapter-chips">
                    {item.chapterDetails.map((ch) => (
                      <div className="chapter-chip" key={ch.ch}>
                        <strong>{ch.ch}</strong>
                        <span>{ch.detail}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </article>
          )
        })}
      </div>
    </section>
  )
}
