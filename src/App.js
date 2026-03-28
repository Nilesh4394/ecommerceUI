import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import ProductList from "./pages/ProductList";  
import Register from "./pages/Register";
import Cart from "./pages/Cart";
import Navbar from "./components/Navbar";
import Checkout from "./pages/Checkout";
import Orders from "./pages/Orders";
import ProductDetails from "./pages/ProductDetails";
import AdminAddProduct from "./pages/AdminAddProduct";
import AddProduct from "./pages/AddProduct";
import Success from "./pages/Success";
import "./styles.css"
function App() {
    return (
  <BrowserRouter>
      <Navbar />
      <div className="page">
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/Register" element={<Register />} />
        <Route path="/products" element={<ProductList />} />
        <Route path="/Cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/orders" element={<Orders />} />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/admin" element={<AdminAddProduct />} />
        <Route path="/add-product" element={<AddProduct />} />
        <Route path="/success" element={<Success />} />
      </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
