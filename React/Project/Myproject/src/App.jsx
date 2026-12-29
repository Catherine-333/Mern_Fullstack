
import { useState } from 'react'
import './App.css'

const Icon = ({ name, size = 20 }) => {
  const paths = {
    search: <><circle cx="11" cy="11" r="6"/><path d="m16 16 4 4"/></>,
    heart: <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/>,
    bookmark: <path d="M6 3h12v18l-6-4-6 4V3Z"/>,
    arrow: <><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></>,
    menu: <><path d="M4 7h16M4 12h16M4 17h16"/></>,
    close: <><path d="m6 6 12 12M18 6 6 18"/></>,
  }

  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[name]}
    </svg>
  )
}

const categories = [
  { name: 'Architecture', label: 'அக்ரிடெக்சர்', color: '#b95f45', image: 'https://images.unsplash.com/photo-1605649487212-47bdab064df7?auto=format&fit=crop&w=500&q=80' },
  { name: 'Art & Craft', label: 'கலை & கைவினை', color: '#4f7d69', image: 'https://images.unsplash.com/photo-1599901789024-2e4b78b4d7e9?auto=format&fit=crop&w=500&q=80' },
  { name: 'Cuisine', label: 'உணவு', color: '#d09246', image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=500&q=80' },
  { name: 'Music', label: 'இசை', color: '#7c6652', image: 'https://images.unsplash.com/photo-1524678714210-9917a6c619c2?auto=format&fit=crop&w=500&q=80' },
]

const stories = [
  {
    tag: 'ART & CRAFT',
    title: 'The Living Loom of Kanchipuram',
    excerpt: 'Meet the artisans keeping an ancient weaving tradition alive, one exquisite silk thread at a time.',
    author: 'Meera Krishnan',
    read: '6 min read',
    image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=900&q=85',
  },
  {
    tag: 'CUISINE',
    title: 'Recipes That Carry a Family Name',
    excerpt: 'A journey through heirloom recipes and the quiet stories served around the family table.',
    author: 'Anand Pillai',
    read: '4 min read',
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=900&q=85',
  },
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [saved, setSaved] = useState([])

  const toggleSaved = (index) => {
    setSaved((current) => current.includes(index) ? current.filter((item) => item !== index) : [...current, index])
  }

  return (
    <div className="site-shell">
      <header className="navbar">
        <a className="brand" href="#top" aria-label="Namma Parampariyam home">
          <span className="brand-mark"><span>ந</span></span>
          <span className="brand-copy">
            <strong>Namma Parampariyam</strong>
            <small>Our living heritage</small>
          </span>
        </a>

        <nav className={menuOpen ? 'nav-links open' : 'nav-links'} aria-label="Main navigation">
          <a className="active" href="#discover" onClick={() => setMenuOpen(false)}>Discover</a>
          <a href="#stories" onClick={() => setMenuOpen(false)}>Stories</a>
          <a href="#collections" onClick={() => setMenuOpen(false)}>Collections</a>
          <a href="#community" onClick={() => setMenuOpen(false)}>Community</a>
        </nav>

        <div className="nav-actions">
          {searchOpen && <input className="search-field" autoFocus placeholder="Search heritage..." />}
          <button className="icon-button" onClick={() => setSearchOpen((value) => !value)} aria-label="Search">
            <Icon name="search" />
          </button>
          <button className="join-button">Join the circle</button>
          <button className="menu-button" onClick={() => setMenuOpen((value) => !value)} aria-label="Toggle menu">
            <Icon name={menuOpen ? 'close' : 'menu'} />
          </button>
        </div>
      </header>

      <main id="top">
        <section className="hero" id="discover">
          <div className="hero-pattern" />
          <div className="hero-content">
            <p className="eyebrow">Preserving the past, inspiring the future</p>
            <h1>Stories woven into<br /><em>our heritage.</em></h1>
            <p className="hero-subtitle">Explore traditions, timeless crafts and living cultures from every corner of Tamil Nadu.</p>
            <a className="explore-button" href="#collections">
              Explore traditions <span><Icon name="arrow" /></span>
            </a>
          </div>

          <div className="hero-visual" aria-label="Traditional temple architecture">
            <div className="sun" />
            <div className="temple">
              <div className="temple-roof roof-one"><i /><i /><i /><i /><i /></div>
              <div className="temple-roof roof-two"><i /><i /><i /><i /></div>
              <div className="temple-body">
                <div className="temple-columns"><b /><b /><b /><b /><b /></div>
              </div>
            </div>
            <div className="hero-caption">
              <small>Featured heritage</small>
              <strong>Chola architecture</strong>
            </div>
          </div>
        </section>

        <section className="collections" id="collections">
          <div className="section-heading">
            <div>
              <p className="eyebrow dark">Explore our roots</p>
              <h2>Traditions & Culture</h2>
            </div>
            <a href="#stories">View all <Icon name="arrow" size={18} /></a>
          </div>

          <div className="category-grid">
            {categories.map((category) => (
              <article className="category-card" key={category.name} style={{ '--accent': category.color }}>
                <img src={category.image} alt="" />
                <div className="category-overlay" />
                <div className="category-number">0{categories.indexOf(category) + 1}</div>
                <div className="category-copy">
                  <h3>{category.name}</h3>
                  <p>{category.label}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="stories" id="stories">
          <div className="section-heading">
            <div>
              <p className="eyebrow dark">From the journal</p>
              <h2>Stories from the soil</h2>
            </div>
          </div>
          <div className="story-grid">
            {stories.map((story, index) => (
              <article className="story-card" key={story.title}>
                <div className="story-image">
                  <img src={story.image} alt="" />
                  <span>{story.tag}</span>
                </div>
                <div className="story-body">
                  <h3>{story.title}</h3>
                  <p>{story.excerpt}</p>
                  <div className="story-footer">
                    <div><strong>{story.author}</strong><small>{story.read}</small></div>
                    <button className={saved.includes(index) ? 'save-button saved' : 'save-button'} onClick={() => toggleSaved(index)} aria-label="Save story">
                      <Icon name="bookmark" size={18} />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="community" id="community">
          <p className="eyebrow">A growing heritage circle</p>
          <h2>Every tradition has a keeper.</h2>
          <p>Share a story, celebrate a craft, or help us preserve a piece of history.</p>
          <button className="join-button light">Become a contributor <Icon name="arrow" size={18} /></button>
        </section>
      </main>
    </div>
  )
}

export default App
