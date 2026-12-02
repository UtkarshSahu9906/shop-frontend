import { useEffect, useState } from "react";
import { api } from "../api";
import { money } from "../format";

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  function load() {
    api("/orders/")
      .then(setOrders)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }

  useEffect(load, []);

  async function act(orderId, action) {
    setError("");
    try {
      const updated = await api(`/orders/${orderId}/${action}`, { method: "POST" });
      setOrders((prev) => prev.map((o) => (o.id === orderId ? updated : o)));
    } catch (err) {
      setError(err.message);
    }
  }

  if (loading) return <p>Loading…</p>;

  return (
    <div>
      <h1>My orders</h1>
      {error && <p className="error">{error}</p>}
      {orders.length === 0 && <p className="muted">No orders yet.</p>}
      {orders.map((o) => (
        <div className="card" key={o.id}>
          <div className="row between">
            <strong>Order #{o.id}</strong>
            <span className={`badge ${o.status}`}>{o.status}</span>
          </div>
          <p className="muted">{new Date(o.created_at + "Z").toLocaleString()}</p>
          <ul>
            {o.items.map((i) => (
              <li key={i.product_id}>
                Product #{i.product_id} × {i.quantity} @ {money(i.unit_price)}
              </li>
            ))}
          </ul>
          <p><strong>Total: {money(o.total)}</strong></p>
          {o.status === "pending" && (
            <div className="row">
              <button className="btn" onClick={() => act(o.id, "pay")}>Pay (mock)</button>
              <button className="btn danger" onClick={() => act(o.id, "cancel")}>Cancel</button>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
