import Box from "./Component/Box"
import Product from "./Component/Product"
import "./App.css"

const fruits = [
  { name: "Apple", icon: "🍎", price: 120, discount: 10 },
  { name: "Banana", icon: "🍌", price: 60, discount: 15 },
  { name: "Orange", icon: "🍊", price: 90, discount: 10 },
  { name: "Mango", icon: "🥭", price: 180, discount: 20 },
  { name: "Grapes", icon: "🍇", price: 140, discount: 15 },
  { name: "Pineapple", icon: "🍍", price: 100, discount: 10 },
  { name: "Watermelon", icon: "🍉", price: 80, discount: 20 },
  { name: "Papaya", icon: "🍈", price: 70, discount: 10 },
  { name: "Guava", icon: "🍐", price: 110, discount: 15 },
  { name: "Strawberry", icon: "🍓", price: 250, discount: 20 },
]

const App = () => (
  <>
    <header className="site-header">
      <nav className="site-nav" aria-label="Main navigation">
        <a className="site-brand" href="#home">FreshMart</a>
        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#fruits">Fruits</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>
    </header>
    <main className="store" id="home">
      <section id="fruits" className="fruit-section">
        <h1>Fresh Fruits</h1>
        <p className="store-subtitle">Fresh picks, just for you</p>
        <Box>
          {fruits.map((fruit) => (
            <Product key={fruit.name} {...fruit} />
          ))}
        </Box>
      </section>
    </main>
    <footer className="site-footer">
      <section id="about">
        <h2>About FreshMart</h2>
        <p>We bring a fresh selection of fruits to your table.</p>
      </section>
      <section id="contact">
        <h2>Contact</h2>
        <p>Get in touch with us for questions about our fruits.</p>
      </section>
    </footer>
  </>
)

export default App