import { useState } from "react";

const products = [
  { id: 1, name: "Laptop Stand", category: "Accessories", price: 899 },
  { id: 2, name: "Bluetooth Speaker", category: "Electronics", price: 1499 },
  { id: 3, name: "Cotton T-Shirt", category: "Fashion", price: 499 },
  { id: 4, name: "Wireless Mouse", category: "Electronics", price: 699 },
  { id: 5, name: "Desk Lamp", category: "Home", price: 1199 },
  { id: 6, name: "Running Shoes", category: "Fashion", price: 1999 }
];

export default function App() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = category === "All" || product.category === category;
    return matchesSearch && matchesCategory;
  });

  return (
    <main className="app">
      <section className="topbar">
        <h1>Product Listing UI</h1>
        <div className="filters">
          <input
            type="text"
            placeholder="Search products"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
          <select value={category} onChange={(event) => setCategory(event.target.value)}>
            <option>All</option>
            <option>Accessories</option>
            <option>Electronics</option>
            <option>Fashion</option>
            <option>Home</option>
          </select>
        </div>
      </section>

      <section className="product-grid">
        {filteredProducts.map((product) => (
          <article className="product-card" key={product.id}>
            <div className="image-box">{product.category}</div>
            <h2>{product.name}</h2>
            <p>Rs. {product.price}</p>
            <button>View Product</button>
          </article>
        ))}
      </section>
    </main>
  );
}
