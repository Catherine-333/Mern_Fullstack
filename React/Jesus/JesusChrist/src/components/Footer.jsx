import CrossMark from './CrossMark'

export default function Footer() {
  return (
    <>
      <section className="closing-section">
        <span className="closing-cross" aria-hidden="true">
          <CrossMark />
        </span>
        <span className="eyebrow">வெளிப்படுத்தின விசேஷம் 22:20</span>
        <h2>
          “ஆமென், கர்த்தராகிய இயேசுவே,
          <br />
          <em>வாரும்.”</em>
        </h2>
        <p>
          “இவைகளைச் சாட்சியாக அறிவிக்கிறவர்: மெய்யாகவே நான் சீக்கிரமாய் வருகிறேன்
          என்கிறார்.” — வேதாகமத்தைத் திறந்து வாசியுங்கள்; நம்பிக்கையில் நிலைத்திருங்கள்.
        </p>
        <a className="button button--dark" href="#home">
          முகப்பிற்குச் செல்ல <span aria-hidden="true">↑</span>
        </a>
      </section>

      <footer className="site-footer">
        <a className="brand brand--footer" href="#home">
          <CrossMark />
          <span>
            <strong>நித்திய நம்பிக்கை</strong>
            <small>யோவான் வெளிப்படுத்தின விசேஷம்</small>
          </span>
        </a>
        <p>
          இயேசு கிறிஸ்து, பரலோகம், யோவான் மற்றும் நித்திய வாழ்வின் வசனங்களைத்
          தமிழில் பகிரும் வேதாகமக் காட்சியகம்.
        </p>
        <span className="footer-copy">© 2026 · அன்புடனும் நம்பிக்கையுடனும்</span>
      </footer>
    </>
  )
}
