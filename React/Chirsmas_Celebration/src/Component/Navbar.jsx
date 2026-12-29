import logo from '../assets/logo.jpeg'

const Navbar = () => {
  return (
    <header className='topbar'>
      <a className='brand' href='#home' aria-label='Christmas Celebration home'>
        <img className='brand-logo' src={logo} alt='Christmas Celebration logo' />
        <span>Christmas Celebration</span>
      </a>
      <nav className='main-navigation' aria-label='Main navigation'>
        <a href='#home'>Home</a>
        <a href='#memories'>Days</a>
        <a href='#day-moments'>Gallery</a>
      </nav>
      <a className='day-pill' href='#memories'>
        Celebrate together <span className='pill-star'>✦</span>
      </a>
    </header>
  )
}

export default Navbar
