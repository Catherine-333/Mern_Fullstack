import { MEDIA } from '../data/media'

const TOPIC_CARDS = [
  {
    number: '01',
    eyebrow: 'வெளிப்படுத்தின விசேஷம் 1:17–18',
    title: 'இயேசு கிறிஸ்து',
    description:
      'ஆதியும் அந்தமுமானவர்; மரணத்திற்கும் பாதாளத்திற்குமுரிய திறவுகோல்களை உடைய உயிருள்ள ஆண்டவர். வெளிப்படுத்தின விசேஷத்தின் மையம் பயமல்ல—கிறிஸ்துவின் வெற்றியும் இரட்சிப்பும்.',
    image: MEDIA.jesusRevelation,
    alt: 'ஏழு பொன் குத்துவிளக்குகளின் நடுவில் மகிமையுடன் தோன்றும் இயேசு கிறிஸ்து',
    href: '#jesus',
    cta: 'இயேசுவைப் பற்றி படிக்க',
  },
  {
    number: '02',
    eyebrow: 'வெளிப்படுத்தின விசேஷம் 4:2 · 21:1–4',
    title: 'பரலோகம் & புதிய எருசலேம்',
    description:
      'இப்போது தேவ சிங்காசனத்தின் சந்நிதியில் நிலவும் ஆராதனையும், இனிவரும் புதிய வானமும் புதிய பூமியும்—கண்ணீரும் மரணமும் துக்கமும் இல்லாத நித்திய வீடு.',
    image: MEDIA.newJerusalem,
    alt: 'ஜீவத்தண்ணீர் நதியும் ஜீவவிருட்சமும் கொண்ட பொன்மயமான புதிய எருசலேம்',
    href: '#heaven',
    cta: 'பரலோகக் காட்சியைப் பார்க்க',
  },
  {
    number: '03',
    eyebrow: 'வெளி. 1:9 · யோவான் 21:23 · 11:25',
    title: 'யோவான் & மரணத்தின் வெற்றி',
    description:
      'பத்மு தீவில் தரிசனம் பெற்ற அப்போஸ்தலர் யோவானின் இறுதி நாட்கள் குறித்த வேதாகமமும் வரலாறும், மற்றும் மரணத்தை வென்ற உயிர்த்தெழுதலின் நம்பிக்கையும்.',
    image: MEDIA.deathVictory,
    alt: 'மரணத்தை வென்ற உயிர்த்தெழுதலின் விடியலில் வெற்றுக் கல்லறையும் தூதர்களும்',
    href: '#john-death',
    cta: 'யோவான் & மரணம் அறிய',
  },
]

export default function TopicsOverview() {
  return (
    <>
      <section className="intro section-wrap" id="themes">
        <div className="section-heading">
          <span className="eyebrow">வெளிப்படுத்தின விசேஷம் · முழு அறிமுகம்</span>
          <h2>
            பயத்தை விடப் பெரியது.
            <br />
            <em>நம்பிக்கையின் வெளிப்பாடு.</em>
          </h2>
        </div>
        <div className="intro-copy">
          <p>
            புதிய ஏற்பாட்டின் 22 அதிகாரங்களைக் கொண்ட கடைசி நூலான “வெளிப்படுத்தின விசேஷம்”,
            பத்மு தீவில் அப்போஸ்தலர் யோவானுக்குக் கொடுக்கப்பட்ட தரிசனங்கள் வழியாக இயேசு
            கிறிஸ்துவின் மகிமையையும், இப்போதும் நித்தியத்திலும் உள்ள பரலோக வாழ்வையும்,
            மரணத்தின் மீதான வெற்றியையும் தெளிவாக எடுத்துரைக்கிறது.
          </p>
          <a className="text-link" href="#reading">
            22 அதிகாரங்களின் முழு வாசிப்புப் பாதை <span aria-hidden="true">↗</span>
          </a>
        </div>
      </section>

      <section className="topic-grid section-wrap" aria-label="முக்கிய தலைப்புகள்">
        {TOPIC_CARDS.map((topic) => (
          <article className="topic-card" key={topic.number}>
            <img src={topic.image} alt={topic.alt} loading="lazy" />
            <div className="topic-overlay" />
            <div className="topic-topline">
              <span>{topic.number} / 03</span>
              <span className="topic-arrow" aria-hidden="true">
                ↗
              </span>
            </div>
            <div className="topic-content">
              <span className="topic-reference">{topic.eyebrow}</span>
              <h3>{topic.title}</h3>
              <p>{topic.description}</p>
              <a href={topic.href}>
                {topic.cta} <span aria-hidden="true">→</span>
              </a>
            </div>
          </article>
        ))}
      </section>
    </>
  )
}
