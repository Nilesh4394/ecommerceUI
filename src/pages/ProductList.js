import { useEffect, useState, useContext } from "react";
import { getProducts } from "../services/api";
import { CartContext } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import "./Products.css";

export default function ProductList() {
  const [products, setProducts] = useState([]);
  const { addToCart } = useContext(CartContext);
  const navigate = useNavigate();

  useEffect(() => {
    getProducts().then(data => setProducts(data));
  }, []);

  return (
    <div className="products-container">
      {products.map(p => (
        <div className="card" key={p.id}>

          {/* CLICK → PRODUCT DETAILS */}
         <img className="product-image"
              src={
                p.imageUrl.startsWith("http")
                  ? p.imageUrl
                  : `https://localhost:7043${p.imageUrl}`
              }
              alt={p.name}
              onError={(e) => (e.target.src = "/no-image.png")}
            />

          <h3>{p.name}</h3>
          <p className="price">₹ {p.price}</p>

          <button onClick={() => addToCart(p)}>
            Add to Cart
          </button>
        </div>
      ))}
    </div>
  );
}