import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./AdminLogin.css";

function AdminLogin() {

  const navigate = useNavigate();

  const [admin, setAdmin] = useState({
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setAdmin({
      ...admin,
      [e.target.name]: e.target.value
    });
  };

  const login = (e) => {
    e.preventDefault();

    if (
      admin.email === "admin@gmail.com" &&
      admin.password === "admin123"
    ) {
      alert("Admin Login Successful");
      navigate("/admin/dashboard");
    } else {
      alert("Invalid Admin Credentials");
    }
  };

  return (

    <div className="admin-login">

      <form className="login-card" onSubmit={login}>

        <h1>Admin Login</h1>

        <input
          type="email"
          name="email"
          placeholder="Enter Email"
          value={admin.email}
          onChange={handleChange}
        />

        <input
          type="password"
          name="password"
          placeholder="Enter Password"
          value={admin.password}
          onChange={handleChange}
        />

        <button type="submit">
          Login
        </button>

      </form>

    </div>

  );
}

export default AdminLogin;