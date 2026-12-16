import { HERO_VERSE } from '../data/revelationData'
import { MEDIA } from '../data/media'

export default function HeroSection() {
  return (
    <section className="hero" id="home">
      <img
        className="hero-image"
        src={MEDIA.heroDawn}
        alt="பளிங்குக் கடலின் மீது பொற்காலை ஒளியும் நித்திய நம்பிக்கையும்"
      />
      <div className="hero-shade" />

      <div className="hero-content">
        <span className="eyebrow hero-eyebrow">
          <span className="eyebrow-dot" />
          யோவான் வெளிப்படுத்தின விசேஷம் · 22 அதிகாரங்கள்
        </span>
        <h1>
          முடிவின் பின்னாலும்
          <br />
          <em>நம்பிக்கை</em> இருக்கிறது.
        </h1>
        <p>
          இயேசு கிறிஸ்துவின் மகிமை, இப்போதும் இனிமேலும் பரலோகம் எப்படி இருக்கும்,
          யோவானின் பத்மு தீவு தரிசனம் மற்றும் மரணத்தை வெல்லும் நித்திய வாழ்வு—
          முழுமையான தமிழ் வேதாகம வசனங்களோடும் அதிகாரக் குறிப்புகளோடும் அறிந்துகொள்வோம்.
        </p>

        <blockquote className="hero-verse-pill">
          <p>“{HERO_VERSE.verse}”</p>
          <cite>— {HERO_VERSE.reference}</cite>
        </blockquote>

        <div className="hero-actions">
          <a className="button button--light" href="#jesus">
            இயேசுவை அறிந்துகொள் <span aria-hidden="true">↓</span>
          </a>
          <a className="text-link text-link--light" href="#heaven">
            பரலோகம் எப்படி இருக்கும்? <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>

      <div className="hero-caption">
        <span>நம்பிக்கையின் புதிய விடியல்</span>
        <span className="caption-line" />
        <span>{HERO_VERSE.reference}</span>
      </div>
      <div className="hero-index" aria-hidden="true">
        01 <span>/</span> 22 அதிகாரங்கள்
      </div>
    </section>
  )
}
