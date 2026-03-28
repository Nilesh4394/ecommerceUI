import { useState } from "react";

export default function AdminAddProduct() {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState(null);

  const handleUpload = async () => {
    const formData = new FormData();

    formData.append("name", name);
    formData.append("price", price);
    formData.append("image", image);

    const res = await fetch("https://localhost:7043/api/Product/upload", {
      method: "POST",
      body: formData
    });

    if (res.ok) {
      alert("Product Added ✅");
    } else {
      alert("Error ❌");
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Add Product</h2>

      <input
        placeholder="Product Name"
        onChange={(e) => setName(e.target.value)}
      />

      <br /><br />

      <input
        type="number"
        placeholder="Price"
        onChange={(e) => setPrice(e.target.value)}
      />

      <br /><br />

      <input
        type="file"
        onChange={(e) => setImage(e.target.files[0])}
      />

      <br /><br />

      <button onClick={handleUpload}>Upload Product</button>
    </div>
  );
}