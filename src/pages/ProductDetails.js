import { useParams } from "react-router-dom";
import { useEffect, useState, useContext } from "react";
import { CartContext } from "../context/CartContext";

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    fetch(`https://localhost:7043/api/product/${id}`)
      .then(res => res.json())
      .then(data => setProduct(data));
  }, [id]);

  if (!product) return <h2>Loading...</h2>;

  return (
    <div style={{ display: "flex", padding: 20 }}>

      <img 
        src={`https://localhost:7043${product.imageUrl}`} 
        width="300" alt="" className="cart-img"
      />

      <div style={{ marginLeft: 30 }}>
        <h2>{product.name}</h2>
        <h3>₹ {product.price}</h3>

        <button onClick={() => addToCart(product)}>
          Add to Cart
        </button>
      </div>

    </div>
  );
}