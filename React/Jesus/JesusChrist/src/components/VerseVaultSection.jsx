import { useMemo, useState } from 'react'
import { VERSE_VAULT } from '../data/revelationData'

const CATEGORIES = [
  'அனைத்தும்',
  'இயேசு கிறிஸ்து',
  'பரலோகம்',
  'மரணம் & நித்தியம்',
  'யோவான் சாட்சி',
]

export default function VerseVaultSection() {
  const [selectedCategory, setSelectedCategory] = useState('அனைத்தும்')
  const [searchQuery, setSearchQuery] = useState('')
  const [copiedId, setCopiedId] = useState(null)

  const filteredVerses = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()
    return VERSE_VAULT.filter((item) => {
      const matchesCategory =
        selectedCategory === 'அனைத்தும்' || item.category === selectedCategory
      if (!matchesCategory) return false
      if (!query) return true
      return (
        item.text.toLowerCase().includes(query) ||
        item.reference.toLowerCase().includes(query) ||
        item.chapter.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query)
      )
    })
  }, [selectedCategory, searchQuery])

  const handleCopy = async (item) => {
    const formatted = `“${item.text}” — ${item.reference}`
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(formatted)
      }
      setCopiedId(item.id)
      window.setTimeout(() => {
        setCopiedId((current) => (current === item.id ? null : current))
      }, 2000)
    } catch {
      setCopiedId(null)
    }
  }

  return (
    <section className="verse-section" id="verses">
      <div className="verse-heading">
        <span className="eyebrow eyebrow--light">
          முழு வேதாகம வசனங்கள் · அதிகாரம் & வசனத்துடன்
        </span>
        <h2>
          நினைவில் நிற்கும்
          <br />
          <em>நம்பிக்கையின் வார்த்தைகள்.</em>
        </h2>
        <p>
          தலைப்பு வாரியாக வடிகட்டவும் அல்லது அதிகார எண் / சொல் மூலம் தேடவும்.
          எந்த வசனத்தையும் ஒரே தட்டில் நகலெடுத்துப் பகிரலாம்.
        </p>
      </div>

      <div className="verse-controls">
        <div
          className="verse-filters"
          role="tablist"
          aria-label="வசனப் பிரிவுகள்"
        >
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                className={
                  active ? 'filter-pill filter-pill--active' : 'filter-pill'
                }
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            )
          })}
        </div>

        <label className="verse-search">
          <span className="sr-only">வசனம் அல்லது அதிகாரம் தேடுக</span>
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="தேடுக (எ.கா: 21, கண்ணீர், ஆட்டுக்குட்டி, பத்மு)..."
          />
        </label>
      </div>

      {filteredVerses.length === 0 ? (
        <p className="verse-empty">
          உங்கள் தேடலுக்குப் பொருந்தும் வசனம் கிடைக்கவில்லை. வேறொரு சொல் அல்லது
          “அனைத்தும்” பிரிவைத் தேர்ந்தெடுக்கவும்.
        </p>
      ) : (
        <div className="verse-grid">
          {filteredVerses.map((verse, index) => {
            const isCopied = copiedId === verse.id
            return (
              <article className="verse-card" key={verse.id}>
                <div className="verse-card-top">
                  <span className="verse-cat">{verse.category}</span>
                  <span className="verse-index">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>
                <span className="verse-mark" aria-hidden="true">
                  “
                </span>
                <p>{verse.text}</p>
                <div className="verse-card-footer">
                  <span className="verse-reference">{verse.reference}</span>
                  <button
                    type="button"
                    className={
                      isCopied ? 'copy-btn copy-btn--done' : 'copy-btn'
                    }
                    onClick={() => handleCopy(verse)}
                  >
                    {isCopied ? 'நகலெடுக்கப்பட்டது ✓' : 'நகலெடு'}
                  </button>
                </div>
              </article>
            )
          })}
        </div>
      )}
    </section>
  )
}
