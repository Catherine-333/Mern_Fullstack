import { DEATH_HOPE_VERSES, JOHN_TIMELINE } from '../data/revelationData'
import { MEDIA } from '../data/media'

export default function JohnDeathSection() {
  return (
    <section className="john-death-wrapper" id="john-death">
      <div className="john-section">
        <div className="john-image-wrap">
          <img
            src={MEDIA.johnPatmos}
            alt="பத்மு தீவில் வெளிப்படுத்தின விசேஷத்தை எழுதும் அப்போஸ்தலர் யோவான்"
            loading="lazy"
          />
          <span className="image-note">
            பத்மு தீவில் யோவான் · வெளிப்படுத்தின விசேஷம் 1:9
          </span>
        </div>

        <div className="john-content">
          <span className="eyebrow">யோவானின் வாழ்க்கை & மரணம் எப்படி?</span>
          <h2>
            பத்மு தீவு முதல் எபேசு வரை.
            <br />
            <em>வேதாகமமும் வரலாறும் சொல்வது என்ன?</em>
          </h2>
          <p>
            வெளிப்படுத்தின விசேஷத்தை எழுதிய அப்போஸ்தலர் யோவான், இயேசுவுக்கு மிகவும்
            நெருக்கமான சீஷன். இயேசுவின் சாட்சியினிமித்தம் பத்மு தீவிற்கு நாடுகடத்தப்பட்ட
            யோவானின் இறுதி நாட்கள் மற்றும் மரணம் குறித்து வேதாகமமும் ஆதி திருச்சபை
            வரலாறும் தெளிவான பார்வையைத் தருகின்றன:
          </p>

          <div className="timeline-list">
            {JOHN_TIMELINE.map((entry) => (
              <article className="timeline-item" key={entry.step}>
                <div className="timeline-step">{entry.step}</div>
                <div className="timeline-body">
                  <div className="timeline-meta">
                    <span>{entry.period}</span>
                    <span className="ref-badge">{entry.reference}</span>
                  </div>
                  <h3>{entry.title}</h3>
                  <p>{entry.description}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="truth-note">
            <span className="truth-icon" aria-hidden="true">
              i
            </span>
            <p>
              <strong>முக்கியத் தெளிவு (வேதாகமம் vs மரபு):</strong>
              <br />
              யோவான் எங்கே, எப்படி மரித்தார் என்ற நேரடி வசனம் வேதாகமத்தில் இல்லை
              (யோவான் 21:23 இதற்கான விளக்கத்தைத் தருகிறது). ஆனால் மற்ற
              அப்போஸ்தலர்களைப் போல் வாள் அல்லது சிலுவையால் இரத்தசாட்சியாக மரிக்காமல்,
              முதிர்வயதில் எபேசுவில் இயற்கையாக மரித்த ஒரே அப்போஸ்தலர் யோவான் என்பது
              ஆதி திருச்சபை வரலாற்றாசிரியர்களின் (கி.பி. 2–4ஆம் நூற்றாண்டு) ஒருமித்த
              பதிவாகும்.
            </p>
          </div>
        </div>
      </div>

      <div className="death-hope-band">
        <div className="section-wrap death-hope-grid">
          <div className="death-hope-copy">
            <span className="eyebrow eyebrow--light">
              மரணத்திற்குப் பின்னான நம்பிக்கை
            </span>
            <h2>
              மரணம் முடிவல்ல;
              <br />
              <em>நித்திய வாழ்வின் வாசல்.</em>
            </h2>
            <p>
              வெளிப்படுத்தின விசேஷம் 1:18-ல் இயேசு “நான் மரணத்திற்கும்
              பாதாளத்திற்குமுரிய திறவுகோல்களை உடையவராயிருக்கிறேன்” என்று
              அறிவிக்கிறார். விசுவாசிகளுக்கு மரணம் என்பது பயமல்ல—கிறிஸ்துவுக்குள்
              கிடைக்கும் இளைப்பாறுதலும் உயிர்த்தெழுதலின் நிச்சயமும் ஆகும்.
            </p>

            <div className="death-verses">
              {DEATH_HOPE_VERSES.map((item) => (
                <article className="death-verse-card" key={item.reference}>
                  <span className="ref-badge ref-badge--gold">
                    {item.reference}
                  </span>
                  <h3>{item.title}</h3>
                  <blockquote>“{item.verse}”</blockquote>
                </article>
              ))}
            </div>
          </div>

          <div className="death-hope-media">
            <img
              src={MEDIA.deathVictory}
              alt="உயிர்த்தெழுந்த கிறிஸ்து வெற்றுக் கல்லறையின் அருகே காட்சியளிக்கும் ஓவியம்"
              loading="lazy"
            />
            <span className="image-note">
              உயிர்த்தெழுதலின் விடியல் · யோவான் 11:25–26
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
