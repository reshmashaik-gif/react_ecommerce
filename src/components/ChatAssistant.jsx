
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const API_URL = "http://localhost:3000";

export default function ChatAssistant() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([
    { role: "assistant", text: "Hi! Tell me what you're shopping for, your budget, or both." }
  ]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  async function handleSend(e) {
    e?.preventDefault();
    const query = input.trim();
    if (!query || loading) return;

    setMessages((current) => [...current, { role: "user", text: query }]);
    setInput("");
    setLoading(true);

    try {
      const { data } = await axios.get(`${API_URL}/products`);
      const budgetMatch = query.match(/(?:under|below|less than)\s*[₹rs.]?\s*([\d,]+)/i);
      const budget = budgetMatch ? Number(budgetMatch[1].replace(/,/g, "")) : Infinity;
      const words = query.toLowerCase().split(/\W+/).filter((word) => word.length > 2);

      const matches = data.filter((product) => {
        const searchable = `${product.name} ${product.category} ${product.description}`.toLowerCase();
        const withinBudget = Number(product.price) <= budget;
        const keywordMatch = words.some((word) => searchable.includes(word));
        return withinBudget && (words.length === 0 || keywordMatch);
      }).slice(0, 3);

      const reply = matches.length
        ? `I found ${matches.length} product${matches.length > 1 ? "s" : ""} that may match your request.`
        : "I couldn't find a close match. Try a category such as electronics, or give me a budget.";

      setMessages((current) => [
        ...current,
        { role: "assistant", text: reply, products: matches }
      ]);
    } catch {
      setMessages((current) => [
        ...current,
        { role: "assistant", text: "I couldn't reach the product service. Please try again." }
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <button
        className="chat-launcher"
        aria-label={open ? "Close shopping assistant" : "Open shopping assistant"}
        onClick={() => setOpen((value) => !value)}
      >
        {open ? "×" : "✦"}
      </button>

      {open && (
        <aside className="chat-panel" aria-label="AI shopping assistant">
          <div className="chat-header">
            <div>
              <strong>Cartify AI</strong>
              <span>Shopping assistant</span>
            </div>
            <button aria-label="Close" onClick={() => setOpen(false)}>×</button>
          </div>

          <div className="chat-messages" aria-live="polite">
            {messages.map((message, index) => (
              <div key={index} className={`message ${message.role}`}>
                <p>{message.text}</p>
                {message.products?.map((product) => (
                  <button
                    className="chat-product"
                    key={product.id}
                    onClick={() => navigate(`/productdetail/${product.id}`)}
                  >
                    <img src={product.image} alt="" />
                    <span>
                      <strong>{product.name}</strong>
                      <small>₹{Number(product.price).toLocaleString("en-IN")}</small>
                    </span>
                  </button>
                ))}
              </div>
            ))}
            {loading && <div className="message assistant"><p>Thinking…</p></div>}
          </div>

          <form className="chat-input" onSubmit={handleSend}>
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about products..."
              aria-label="Ask about products"
            />
            <button disabled={loading || !input.trim()}>Send</button>
          </form>
        </aside>
      )}
    </>
  );
}
