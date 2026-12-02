import { useEffect, useState } from "react";
import { api } from "../api";

const empty = { name: "", description: "", price: "", stock: "" };

function ProductRow({ product, onSaved, onDeleted, onError }) {
  const [price, setPrice] = useState(product.price);
  const [stock, setStock] = useState(product.stock);

  async function save() {
    try {
      const updated = await api(`/products/${product.id}`, {
        method: "PATCH",
        body: { price: Number(price), stock: Number(stock) },
      });
      onSaved(updated);
    } catch (err) {
      onError(err.message);
    }
  }

  async function remove() {
    if (!confirm(`Delete "${product.name}"?`)) return;
    try {
      await api(`/products/${product.id}`, { method: "DELETE" });
      onDeleted(product.id);
    } catch (err) {
      onError(err.message);
    }
  }

  return (
    <tr>
      <td>{product.id}</td>
      <td>{product.name}</td>
      <td><input type="number" step="0.01" min="0" className="qty" value={price} onChange={(e) => setPrice(e.target.value)} /></td>
      <td><input type="number" min="0" className="qty" value={stock} onChange={(e) => setStock(e.target.value)} /></td>
      <td className="row">
        <button className="btn" onClick={save}>Save</button>
        <button className="btn danger" onClick={remove}>Delete</button>
      </td>
    </tr>
  );
}

export default function Admin() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState(empty);
  const [error, setError] = useState("");

  useEffect(() => {
    api("/products/?limit=100").then(setProducts).catch((e) => setError(e.message));
  }, []);

  const set = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  async function create(e) {
    e.preventDefault();
    setError("");
    try {
      const created = await api("/products/", {
        method: "POST",
        body: {
          name: form.name,
          description: form.description || null,
          price: Number(form.price),
          stock: Number(form.stock || 0),
        },
      });
      setProducts((prev) => [...prev, created]);
      setForm(empty);
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div>
      <h1>Admin: products</h1>
      {error && <p className="error">{error}</p>}

      <form className="card form" onSubmit={create}>
        <h3>Add product</h3>
        <input placeholder="Name" value={form.name} onChange={set("name")} required />
        <input placeholder="Description (optional)" value={form.description} onChange={set("description")} />
        <input type="number" step="0.01" min="0.01" placeholder="Price" value={form.price} onChange={set("price")} required />
        <input type="number" min="0" placeholder="Stock" value={form.stock} onChange={set("stock")} />
        <button className="btn">Add product</button>
      </form>

      <table>
        <thead>
          <tr><th>ID</th><th>Name</th><th>Price</th><th>Stock</th><th></th></tr>
        </thead>
        <tbody>
          {products.map((p) => (
            <ProductRow
              key={p.id}
              product={p}
              onSaved={(u) => setProducts((prev) => prev.map((x) => (x.id === u.id ? u : x)))}
              onDeleted={(id) => setProducts((prev) => prev.filter((x) => x.id !== id))}
              onError={setError}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}
