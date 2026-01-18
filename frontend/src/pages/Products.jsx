import React, { useEffect, useState } from "react";
import { api, clearToken } from "../api.js";
import { useNavigate } from "react-router-dom";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [msg, setMsg] = useState("");

  const navigate = useNavigate();

  async function loadProducts() {
    setLoading(true);
    setError("");
    try {
      const data = await api.getProducts(); // GET /api/products
      setProducts(data);
    } catch (e) {
      setError(e.message || "Erro ao carregar produtos");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadProducts();
  }, []);

  async function buy(productId) {
    setMsg("");
    setError("");
    try {
      const order = await api.createOrder(productId, 1); // POST /api/orders
      const id = order?.orderId || order?.OrderId || "OK";
      setMsg(`✅ Pedido criado: ${id}`);
    } catch (e) {
      setError(e.message || "Erro ao criar pedido");
    }
  }

  function logout() {
    clearToken();
    navigate("/login", { replace: true });
  }

  return (
    <div style={{ maxWidth: 720, margin: "40px auto", fontFamily: "Arial" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h2 style={{ margin: 0 }}>Produtos</h2>
        <button onClick={logout}>Sair</button>
      </div>

      {loading && <p>Carregando...</p>}
      {error && <p style={{ color: "crimson" }}>{error}</p>}
      {msg && <p style={{ color: "green" }}>{msg}</p>}

      {!loading && !error && (
        <div style={{ display: "grid", gap: 12, marginTop: 12 }}>
          {products.map((p) => (
            <div
              key={p.id}
              style={{
                border: "1px solid #ddd",
                borderRadius: 10,
                padding: 12,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <div>
                <div style={{ fontWeight: 700 }}>{p.name}</div>
                <div style={{ opacity: 0.7 }}>ID: {p.id}</div>
              </div>

              <button onClick={() => buy(p.id)}>Comprar</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}