import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { api } from "../api";
import { money } from "../format";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

export default function Cart() {
  const { items, setQuantity, remove, clear, total } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function checkout() {
    if (!user) {
      navigate("/login");
      return;
    }
    setError("");
    setBusy(true);
    try {
      await api("/orders/", {
        method: "POST",
        body: { items: items.map((i) => ({ product_id: i.product.id, quantity: i.quantity })) },
      });
      clear();
      navigate("/orders");
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  if (items.length === 0) {
    return (
      <div>
        <h1>Your cart</h1>
        <p className="muted">Your cart is empty. <Link to="/">Browse products</Link></p>
      </div>
    );
  }

  return (
    <div>
      <h1>Your cart</h1>
      {error && <p className="error">{error}</p>}
      <table>
        <thead>
          <tr><th>Product</th><th>Price</th><th>Qty</th><th>Subtotal</th><th></th></tr>
        </thead>
        <tbody>
          {items.map(({ product, quantity }) => (
            <tr key={product.id}>
              <td>{product.name}</td>
              <td>{money(product.price)}</td>
              <td>
                <input
                  type="number"
                  min="1"
                  max={product.stock}
                  value={quantity}
                  onChange={(e) => setQuantity(product.id, Number(e.target.value) || 1)}
                  className="qty"
                />
              </td>
              <td>{money(product.price * quantity)}</td>
              <td><button className="btn danger" onClick={() => remove(product.id)}>Remove</button></td>
            </tr>
          ))}
        </tbody>
      </table>
      <h2>Total: {money(total)}</h2>
      <button className="btn" onClick={checkout} disabled={busy}>
        {busy ? "Placing order…" : user ? "Place order" : "Login to checkout"}
      </button>
    </div>
  );
}
