import React, { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [products, setProducts] = useState([]);
  const [modal, setModal] = useState({ open: false, product: null });

  useEffect(() => {
    axios.get("http://localhost:3001/api/products")
      .then(res => setProducts(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="container">
      <h1>🛒 Product Gallery</h1>
      <div className="grid">
        {products.map(p => (
          <div className="card" key={p._id} onClick={() => setModal({ open: true, product: p })}>
            <img src={p.imageUrl} alt={p.name} />
            <h3>{p.name}</h3>
            <p>${p.price}</p>
          </div>
        ))}
      </div>

      {modal.open && (
        <div className="modal" onClick={() => setModal({ open: false, product: null })}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <img src={modal.product.imageUrl} alt={modal.product.name} />
            <h2>{modal.product.name}</h2>
            <p>{modal.product.description}</p>
            <strong>${modal.product.price}</strong>
            <button onClick={() => setModal({ open: false, product: null })}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
