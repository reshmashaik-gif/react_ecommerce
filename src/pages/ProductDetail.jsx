
import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import Navbar2 from "../components/Navbar2";

const API_URL = "http://localhost:3000";

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    axios.get(`${API_URL}/products/${id}`)
      .then((res) => { setProduct(res.data); setStatus("success"); })
      .catch(() => setStatus("error"));
  }, [id]);

  if (status === "loading") return <><Navbar2 /><div className="state-card">Loading product…</div></>;
  if (status === "error" || !product) return <><Navbar2 /><div className="state-card error-state"><h2>Product not found</h2><button className="secondary-btn" onClick={() => navigate("/")}>Back to shop</button></div></>;

  return (
    <>
      <Navbar2 />
      <main className="detail-page">
        <button className="back-btn" onClick={() => navigate(-1)}>← Back</button>
        <section className="detail-card">
          <div className="detail-image">
            <img src={product.image} alt={product.name} />
          </div>
          <div className="detail-info">
            <span className="category-pill">{product.category}</span>
            <h1>{product.name}</h1>
            <p>{product.description}</p>
            <strong className="detail-price">₹{Number(product.price).toLocaleString("en-IN")}</strong>
            <div className="quantity">
              <button onClick={() => setQuantity((q) => Math.max(1, q - 1))}>−</button>
              <span aria-live="polite">{quantity}</span>
              <button onClick={() => setQuantity((q) => q + 1)}>+</button>
            </div>
            <button className="primary-btn" onClick={() => alert(`Demo: ${quantity} item(s) added to cart`)}>
              Add to cart
            </button>
          </div>
        </section>
      </main>
    </>
  );
}
