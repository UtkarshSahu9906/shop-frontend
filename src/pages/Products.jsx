import { useEffect, useState } from "react";
import { api } from "../api";
import { money } from "../format";
import { useCart } from "../context/CartContext";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const { add, items } = useCart();

  useEffect(() => {
    setLoading(true);
    api(`/products/?q=${encodeURIComponent(query)}`)
      .then(setProducts)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [query]);

  function handleSearch(e) {
    e.preventDefault();
    setQuery(search);
  }

  const inCart = (id) => items.find((i) => i.product.id === id)?.quantity ?? 0;

  return (
    <div>
      <h1>Products</h1>
      <form onSubmit={handleSearch} className="row">
        <input
          placeholder="Search products…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button className="btn">Search</button>
      </form>

      {error && <p className="error">{error}</p>}
      {loading && <p>Loading…</p>}
      {!loading && products.length === 0 && <p className="muted">No products found.</p>}

      <div className="grid">
        {products.map((p) => (
          <div className="card" key={p.id}>
            <h3>{p.name}</h3>
            <p className="muted">{p.description || "No description"}</p>
            <p className="price">{money(p.price)}</p>
            <p className="muted">{p.stock > 0 ? `${p.stock} in stock` : "Out of stock"}</p>
            <button
              className="btn"
              disabled={p.stock === 0 || inCart(p.id) >= p.stock}
              onClick={() => add(p)}
            >
              {inCart(p.id) > 0 ? `Add another (${inCart(p.id)} in cart)` : "Add to cart"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
