import { useState } from 'react'
import CrossMark from './CrossMark'

const NAV_LINKS = [
  { href: '#jesus', label: 'இயேசு கிறிஸ்து' },
  { href: '#heaven', label: 'பரலோகம்' },
  { href: '#john-death', label: 'யோவான் & மரணம்' },
  { href: '#reading', label: '22 அதிகாரங்கள்' },
  { href: '#gallery', label: 'காட்சியகம்' },
]

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="site-header">
      <a
        className="brand"
        href="#home"
        onClick={closeMenu}
        aria-label="நித்திய நம்பிக்கை முகப்பு"
      >
        <CrossMark />
        <span>
          <strong>நித்திய நம்பிக்கை</strong>
          <small>யோவான் வெளிப்படுத்தின விசேஷம்</small>
        </span>
      </a>

      <button
        className="menu-toggle"
        type="button"
        aria-label={menuOpen ? 'பட்டியலை மூடு' : 'பட்டியலைத் திற'}
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((prev) => !prev)}
      >
        <span />
        <span />
      </button>

      <nav
        className={menuOpen ? 'main-nav main-nav--open' : 'main-nav'}
        aria-label="முதன்மை வழிசெலுத்தல்"
      >
        {NAV_LINKS.map((link) => (
          <a key={link.href} href={link.href} onClick={closeMenu}>
            {link.label}
          </a>
        ))}
        <a className="nav-cta" href="#verses" onClick={closeMenu}>
          வசனக் களஞ்சியம் <span aria-hidden="true">↗</span>
        </a>
      </nav>
    </header>
  )
}
