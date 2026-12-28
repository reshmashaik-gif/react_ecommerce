
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Navbar2 from "../components/Navbar2";

const API_URL = "http://localhost:3000";

export default function UserDashboard() {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    axios.get(`${API_URL}/products`)
      .then((res) => { setProducts(res.data); setStatus("success"); })
      .catch(() => setStatus("error"));
  }, []);

  const categories = useMemo(
    () => ["All", ...new Set(products.map((p) => p.category).filter(Boolean))],
    [products]
  );

  const filtered = products.filter((product) => {
    const matchesSearch = `${product.name} ${product.description}`
      .toLowerCase()
      .includes(search.toLowerCase());
    const matchesCategory = category === "All" || product.category === category;
    return matchesSearch && matchesCategory;
  });

  function logout() {
    localStorage.clear();
    navigate("/userlogin");
  }

  return (
    <>
      <Navbar2 />
      <main className="dashboard-page">
        <div className="dashboard-top">
          <div>
            <p className="eyebrow">Personalized storefront</p>
            <h1>Discover products</h1>
          </div>
          <button className="secondary-btn" onClick={logout}>Logout</button>
        </div>

        <div className="filters">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search products..."
            aria-label="Search products"
          />
          <div className="category-list" aria-label="Product categories">
            {categories.map((item) => (
              <button
                key={item}
                className={category === item ? "category-active" : ""}
                onClick={() => setCategory(item)}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        {status === "loading" && <div className="state-card">Loading products…</div>}
        {status === "error" && (
          <div className="state-card error-state">
            <h3>Product service unavailable</h3>
            <p>Start JSON Server with <code>npm run server</code>.</p>
          </div>
        )}
        {status === "success" && filtered.length === 0 && (
          <div className="state-card">No products match your filters.</div>
        )}

        <div className="product-grid">
          {filtered.map((product) => (
            <article className="product-card" key={product.id}>
              <img src={product.image} alt={product.name} loading="lazy" />
              <div className="product-content">
                <span className="category-pill">{product.category}</span>
                <h3>{product.name}</h3>
                <p className="description">{product.description}</p>
                <div className="product-footer">
                  <strong>₹{Number(product.price).toLocaleString("en-IN")}</strong>
                  <button className="secondary-btn" onClick={() => navigate(`/productdetail/${product.id}`)}>
                    View product
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </main>
    </>
  );
}
