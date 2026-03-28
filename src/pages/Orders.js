import { useEffect, useState } from "react";

export default function Orders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const token = localStorage.getItem("token");

    fetch("https://localhost:7043/api/order", {
      headers: {
        Authorization: `Bearer ${token}`
      }
    })
      .then(res => res.json())
      .then(data => {
        console.log("ORDERS DATA:", data);
        setOrders(data);
      })
      .catch(err => console.error("Error:", err));
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>My Orders</h2>

      {/* No Orders */}
      {orders.length === 0 && <p>No orders found</p>}

      {/* Orders List */}
      {orders.map(o => (
        <div
          key={o.id}
          style={{
            border: "1px solid #ddd",
            borderRadius: "10px",
            padding: "15px",
            marginBottom: "20px",
            background: "#fff",
            boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
          }}
        >
          <h3>Order #{o.id}</h3>

          {/* Items */}
          {o.items?.map(item => (
            <div
              key={item.id}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "15px",
                marginBottom: "10px",
                borderBottom: "1px solid #eee",
                paddingBottom: "10px"
              }}
            >
              {/* IMAGE */}
              <img
                src={
                  item.product?.imageUrl?.startsWith("http")
                    ? item.product.imageUrl
                    : `https://localhost:7043${item.product?.imageUrl}`
                }
                alt={item.product?.name}
                style={{
                  width: "80px",
                  height: "80px",
                  objectFit: "cover",
                  borderRadius: "8px"
                }}
              />

              {/* DETAILS */}
              <div>
                <p><b>{item.product?.name || "Product"}</b></p>
                <p>Qty: {item.quantity}</p>
                <p>₹ {item.product?.price || 0}</p>
              </div>
            </div>
          ))}

          {/* TOTAL */}
          <h4 style={{ marginTop: "10px" }}>
            Total: ₹ {o.totalAmount || 0}
          </h4>
        </div>
      ))}
    </div>
  );
}