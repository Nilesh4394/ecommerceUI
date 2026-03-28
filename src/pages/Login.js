import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
// https://images.pexels.com/photos/6592698/pexels-photo-6592698.jpeg

export default function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const login = async () => {
    try {
      const res = await fetch("https://localhost:7043/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          email: email,
          password: password
        })
      });

      if (!res.ok) {
        alert("Invalid credentials");
        return;
      }

      const data = await res.json();

      // ✅ Save token
      localStorage.setItem("token", data.token);
      alert("Login Successful");

      // ✅ Redirect to products
      navigate("/products");

    } 
    catch (err) {
          console.error(err);
          alert("Login failed");
    }
  };

  return (
    <div className="wrapper signIn" >
      <div className="illustration">
				<img src="https://picsum.photos/id/1/200/300" alt="illustration" />
			</div>
      <div className="form">
        <div className="heading">LOGIN</div>
        <form>
					<div>
						<label htmlFor="name">Email</label>
						 <input
                type="email"
                placeholder="Enter Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
               
              />
					</div>
					<div>
						<label htmlFor="Password">Password</label>
						 <input
                type="password"
                placeholder="Enter Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
					</div>
           <button type="button" onClick={login}>Login</button>
					
				</form>
				<p>
					Don't have account? <Link to="/register">Register</Link>
				</p>
        <p>
					Don't have account? <Link to="/add-product">add</Link>
				</p>
        <p>
					Don't have account? <Link to="/admin">add</Link>
				</p>
      </div>
      
      {/* <input
        type="email"
        placeholder="Enter Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        style={{height:20,width:20 }}
      />

      <br /><br />

      <input
        type="password"
        placeholder="Enter Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <br /><br />

      <button onClick={login}>Login</button>
      <p>
        Don't have account? <Link to="/register">Register</Link>
      </p> */}
    </div>
  );
}