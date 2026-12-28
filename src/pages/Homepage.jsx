
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import ChatAssistant from "../components/ChatAssistant";

const API_URL = "http://localhost:3000";

export default function Homepage() {
  const [products, setProducts] = useState([]);
  const [status, setStatus] = useState("loading");
  const [search, setSearch] = useState("");

  useEffect(() => {
    setStatus("loading");
    axios.get(`${API_URL}/products`)
      .then((res) => {
        setProducts(res.data);
        setStatus("success");
      })
      .catch(() => setStatus("error"));
  }, []);

  const filteredProducts = products.filter((p) =>
    `${p.name} ${p.category}`.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main>
      <header className="site-header">
        <Link className="brand" to="/">Cartify<span>AI</span></Link>
        <nav aria-label="Main navigation">
          <Link to="/">Shop</Link>
          <Link to="/userlogin">Login</Link>
          <Link className="admin-link" to="/adminlogin">Admin</Link>
        </nav>
      </header>

      <section className="hero" aria-labelledby="hero-title">
        <div>
          <p className="eyebrow">AI-powered shopping experience</p>
          <h1 id="hero-title">Find the right product, faster.</h1>
          <p className="hero-copy">
            Browse products or ask our shopping assistant for recommendations
            based on your needs and budget.
          </p>
          <a className="primary-btn" href="#products">Explore products</a>
        </div>
        <div className="hero-card" aria-label="AI shopping assistant preview">
          <div className="bot-dot">✦</div>
          <p className="chat-label">Cartify AI</p>
          <p>“I need headphones under ₹5,000.”</p>
          <div className="mini-recommendation">3 matching products found</div>
        </div>
      </section>

      <section id="products" className="catalog-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Product discovery</p>
            <h2>Featured products</h2>
          </div>
          <label className="search-wrap">
            <span className="sr-only">Search products</span>
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search products..."
            />
          </label>
        </div>

        {status === "loading" && <div className="state-card">Loading products…</div>}
        {status === "error" && (
          <div className="state-card error-state">
            <h3>We couldn't load the products.</h3>
            <p>Make sure JSON Server is running on port 3000 and try again.</p>
          </div>
        )}
        {status === "success" && filteredProducts.length === 0 && (
          <div className="state-card">
            <h3>No products found</h3>
            <p>Try another search term.</p>
          </div>
        )}

        {status === "success" && filteredProducts.length > 0 && (
          <div className="product-grid">
            {filteredProducts.map((product) => (
              <article className="product-card" key={product.id}>
                <img src={product.image} alt={product.name} loading="lazy" />
                <div className="product-content">
                  <span className="category-pill">{product.category}</span>
                  <h3>{product.name}</h3>
                  <p className="description">{product.description}</p>
                  <div className="product-footer">
                    <strong>₹{Number(product.price).toLocaleString("en-IN")}</strong>
                    <Link className="secondary-btn" to={`/productdetail/${product.id}`}>
                      View product
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <footer className="site-footer">
        <span>CartifyAI — React e-commerce frontend demo</span>
        <span>Built with React + Axios + JSON Server</span>
      </footer>
    </main>
  );
}
