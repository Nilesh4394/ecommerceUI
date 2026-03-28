import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";


export default function Register() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const register = async () => {
    try {
      const res = await fetch("https://localhost:7043/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          name: name,
          email: email,
          password: password
        })
      });

      if (!res.ok) {
        alert("Registration failed");
        return;
      }

      alert("Registration Successful");

      // ✅ Redirect to login
      navigate("/");
    } catch (err) {
      console.error(err);
      alert("Error occurred");
    }
  };

  return (
     <div className="wrapper signUp">
      <div className="illustration">
        <img src="https://unsplash.com/photos/a-laptop-with-gears-on-the-screen-on-a-purple-background-d-UmoDIcpEg" alt="illustration" />
      </div>
      <div className="form">
        <div className="heading">CREATE AN ACCOUNT</div>
        <form>
          <div>
            <label htmlFor="name">Name</label>
            <input
                placeholder="Enter Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
          </div>
          <div>
            <label htmlFor="name">E-Mail</label>
            <input
                type="email"
                placeholder="Enter Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
          </div>
          <div>
            <label htmlFor="password">Password</label>
             <input
                  type="password"
                  placeholder="Enter Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
          </div>
          <button onClick={register}>Register</button>
          <h2 align="center" className="or" >
            OR
          </h2>
        </form>
        <p>
          Have an account ? <Link to="/"> Login </Link>
        </p>
      </div>
    </div>

    // <div style={{ padding: 20 }}>
    //   <h2>Register</h2>

    //   <input
    //     placeholder="Enter Name"
    //     value={name}
    //     onChange={(e) => setName(e.target.value)}
    //   />

    //   <br /><br />

    //   <input
    //     type="email"
    //     placeholder="Enter Email"
    //     value={email}
    //     onChange={(e) => setEmail(e.target.value)}
    //   />

    //   <br /><br />

    //   <input
    //     type="password"
    //     placeholder="Enter Password"
    //     value={password}
    //     onChange={(e) => setPassword(e.target.value)}
    //   />

    //   <br /><br />

    //   <button onClick={register}>Register</button>
    // </div>
  );
}