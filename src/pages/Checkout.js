import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

export default function Checkout() {
  const { cart } = useContext(CartContext);
  const navigate = useNavigate();


  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const placeOrder = async () => {
    try{
    const token = localStorage.getItem("token");
     if (!token) {
      alert("Please login first");
      return;
    } 

    const items = cart.map(p => ({
      productId: p.id,
      quantity: p.quantity
    }));

    const res = await fetch("https://localhost:7043/api/order", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({ items })
    });
      if (!res.ok) {
      alert("Order failed ❌");
      return;
    }
    alert("Order Placed Successfully");
    localStorage.removeItem("cart"); // optional if using localStorage
   navigate("/success");
  }
  catch(err){
    console.error(err);
    alert("Order failed ❌"); 
  };
}

  return (
    <div style={{ padding: 20 }}>
      <h2>Checkout</h2>

      <h3>Total: ₹ {total}</h3>

      <button onClick={placeOrder}>
        Place Order
      </button>
    </div>
  );
}