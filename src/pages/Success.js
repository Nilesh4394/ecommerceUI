import { Link } from "react-router-dom";

export default function Success() {
  return (
    <div style={{ textAlign: "center", marginTop: 50 }}>
      <h2>✅ Order Placed Successfully</h2>
      <p>Your order will be delivered soon 🚚</p>

      <Link to="/products">
        <button>Continue Shopping</button>
      </Link>

      <Link to="/orders">
        <button style={{ marginLeft: 10 }}>View Orders</button>
      </Link>
    </div>
  );
}