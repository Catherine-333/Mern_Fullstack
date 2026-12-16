import { useState } from 'react'
import {
  HEAVEN_FUTURE_FEATURES,
  HEAVEN_NOW_FEATURES,
} from '../data/revelationData'
import { MEDIA } from '../data/media'

export default function HeavenSection() {
  const [view, setView] = useState('now')

  const isNow = view === 'now'
  const features = isNow ? HEAVEN_NOW_FEATURES : HEAVEN_FUTURE_FEATURES
  const bannerImage = isNow ? MEDIA.heavenThrone : MEDIA.newJerusalem
  const bannerAlt = isNow
    ? 'பரலோக சிங்காசனமும் ஆட்டுக்குட்டியானவரை ஆராதிக்கும் திரளான கூட்டமும்'
    : 'புதிய எருசலேமின் பொன் நகரம், ஜீவத்தண்ணீர் நதி மற்றும் ஜீவவிருட்சம்'

  return (
    <section className="heaven-wrapper" id="heaven">
      <div className="heaven-banner">
        <img src={bannerImage} alt={bannerAlt} loading="lazy" />
        <div className="heaven-overlay" />

        <div className="heaven-banner-content">
          <span className="eyebrow eyebrow--light">
            பரலோகக் காட்சி · இப்போதும் இனிமேலும்
          </span>
          <h2>
            பரலோகம் <em>எப்படி இருக்கும்?</em>
          </h2>
          <p>
            வேதாகமம் பரலோகத்தை இரண்டு நிலைகளில் நமக்குக் காட்டுகிறது: (1) இப்போது
            இயேசுவின் சந்நிதியில் நிலவும் தற்போதைய பரலோகம் (அதிகாரங்கள் 4, 5, 7),
            மற்றும் (2) இனி வரவிருக்கும் புதிய வானமும் புதிய பூமியும் — புதிய எருசலேமும்
            (அதிகாரங்கள் 21, 22).
          </p>

          <div className="heaven-switch" role="tablist" aria-label="பரலோக நிலைகள்">
            <button
              type="button"
              role="tab"
              aria-selected={isNow}
              className={
                isNow ? 'heaven-tab heaven-tab--active' : 'heaven-tab'
              }
              onClick={() => setView('now')}
            >
              இப்போது பரலோகம் எப்படி இருக்கிறது? (அதி. 4–7)
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={!isNow}
              className={
                !isNow ? 'heaven-tab heaven-tab--active' : 'heaven-tab'
              }
              onClick={() => setView('future')}
            >
              இனிவரும் புதிய எருசலேம் (அதி. 21–22)
            </button>
          </div>
        </div>

        <span className="heaven-side-label">
          {isNow
            ? 'வெளிப்படுத்தின விசேஷம் 4:2–11 · 7:17'
            : 'வெளிப்படுத்தின விசேஷம் 21:1–23 · 22:1–5'}
        </span>
      </div>

      <div className="heaven-details section-wrap">
        <div className="heaven-details-header">
          <span className="eyebrow">
            {isNow
              ? 'தற்போதைய பரலோக நிலை · வெளி. 4, 5, 7 & லூக்கா 23:43'
              : 'நித்திய புதிய படைப்பு · வெளி. 21 & 22'}
          </span>
          <h3>
            {isNow
              ? 'இப்போதும் பரலோகத்தில் நடப்பதும் விசுவாசிகளின் இளைப்பாறுதலும்'
              : 'புதிய வானம், புதிய பூமி & புதிய எருசலேமின் மகிமை'}
          </h3>
        </div>

        <div className="heaven-grid">
          {features.map((item) => (
            <article className="heaven-card" key={item.number + item.reference}>
              <div className="heaven-card-top">
                <span className="heaven-card-num">{item.number}</span>
                <span className="ref-badge ref-badge--light">
                  {item.reference}
                </span>
              </div>
              <h4>{item.title}</h4>
              <blockquote className="heaven-quote">“{item.verse}”</blockquote>
              <p className="heaven-note">{item.detail}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
