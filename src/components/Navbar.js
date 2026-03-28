import { Link } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import "./Navbar.css";

export default function Navbar() {
  const { cart } = useContext(CartContext);

  return (
    <div className="navbar">
       <h2 className="logo">store</h2>
        <div className="nav-links">
          <Link to="/products">Products</Link>
           <Link to="/orders">Orders</Link>
          <Link to="/cart" className="cart">Cart 🛒 ({cart.length})</Link>
          {/* <Link to="/">Login</Link> */}
        </div>
    </div>
  );
}