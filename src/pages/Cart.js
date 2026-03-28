import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import "./Cart.css";
import { useNavigate } from "react-router-dom";
export default function Cart() {
  const { cart, removeItem, increaseQty, decreaseQty } = useContext(CartContext);
   const navigate = useNavigate();
  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="cart-container">
      
      {/* LEFT SIDE (Items) */}
      <div className="cart-left">
        <h2>My Cart</h2>

        {cart.length === 0 && <p>Your cart is empty</p>}

        {cart.map(item => (
          <div className="cart-item" key={item.id}>
            
           {/* <img  src={item.imageUrl}  alt={item.name} className="cart-img"/> */}
            <img className="cart-img"
              src={
                item.imageUrl.startsWith("http")
                  ? item.imageUrl
                  : `https://localhost:7043${item.imageUrl}`
              }
              alt={item.name}
              onError={(e) => (e.target.src = "/no-image.png")}
            />

            <div className="item-details">
              <h4>{item.name}</h4>
              <p>₹ {item.price}</p>

              <div className="qty">
                <button onClick={() => decreaseQty(item.id)}>-</button>
                <span>{item.quantity}</span>
                <button onClick={() => increaseQty(item.id)}>+</button>
              </div>

              <button className="remove" onClick={() => removeItem(item.id)}>
                REMOVE
              </button>
            </div>

          </div>
        ))}
      </div>

      {/* RIGHT SIDE (Summary) */}
      <div className="cart-right">
        <h3>PRICE DETAILS</h3>

        <div className="price-row">
          <span>Items ({cart.length})</span>
          <span>₹ {total}</span>
        </div>

        <div className="price-row total">
          <span>Total</span>
          <span>₹ {total}</span>
        </div>

        <button  className="place-order" 
          onClick={() => navigate("/checkout")}
        >
          Place Order
        </button>
      </div>

    </div>
  );
}