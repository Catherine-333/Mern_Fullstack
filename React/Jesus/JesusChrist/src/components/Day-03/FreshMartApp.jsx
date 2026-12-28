import Box from "./Box";
import Product from "./Product";
import "./freshmart.css";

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
];

const FreshMartApp = () => (
  <div className="freshmart-scope overflow-hidden rounded-xl border border-slate-200">
    <header className="site-header">
      <nav className="site-nav" aria-label="FreshMart navigation">
        <a className="site-brand" href="#freshmart-home">
          FreshMart
        </a>
        <div className="nav-links">
          <a href="#freshmart-home">Home</a>
          <a href="#freshmart-fruits">Fruits</a>
          <a href="#freshmart-about">About</a>
          <a href="#freshmart-contact">Contact</a>
        </div>
      </nav>
    </header>
    <main className="store" id="freshmart-home">
      <section id="freshmart-fruits" className="fruit-section">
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
      <section id="freshmart-about">
        <h2>About FreshMart</h2>
        <p>We bring a fresh selection of fruits to your table.</p>
      </section>
      <section id="freshmart-contact">
        <h2>Contact</h2>
        <p>Get in touch with us for questions about our fruits.</p>
      </section>
    </footer>
  </div>
);

export default FreshMartApp;
