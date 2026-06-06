function Navbar() {
  return (
    <nav className="navbar">
      <h2>ShopEasy</h2>
      <div>
        <a href="#deals">Deals</a>
        <a href="#categories">Categories</a>
        <a href="#footer">Contact</a>
      </div>
    </nav>
  );
}

function HeroSection() {
  return (
    <section className="hero">
      <div>
        <p className="tag">Component Hunt</p>
        <h1>Popular shopping website broken into React components</h1>
        <p>Navbar, hero, product cards, sidebar, newsletter and footer are reusable pieces.</p>
      </div>
      <button>Explore Deals</button>
    </section>
  );
}

function Sidebar() {
  return (
    <aside className="sidebar">
      <h3>Sidebar</h3>
      <p>Filters</p>
      <p>Categories</p>
      <p>Price Range</p>
      <p>Ratings</p>
    </aside>
  );
}

function ProductCard({ name, price, category }) {
  return (
    <article className="card">
      <div className="product-image">{category}</div>
      <h3>{name}</h3>
      <p>{price}</p>
      <button>Add to Cart</button>
    </article>
  );
}

function ProductGrid() {
  const products = [
    { name: "Wireless Headphones", price: "Rs. 1,999", category: "Audio" },
    { name: "Smart Watch", price: "Rs. 2,499", category: "Gadget" },
    { name: "Travel Backpack", price: "Rs. 1,299", category: "Bag" }
  ];

  return (
    <section className="grid" id="deals">
      {products.map((product) => (
        <ProductCard key={product.name} {...product} />
      ))}
    </section>
  );
}

function Footer() {
  return (
    <footer id="footer">
      <p>Footer Component - links, help center and social media can stay here.</p>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <Navbar />
      <HeroSection />
      <main className="layout">
        <Sidebar />
        <ProductGrid />
      </main>
      <Footer />
    </>
  );
}
