import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Login.css";

function Login() {
  const navigate = useNavigate();

  const [user, setUser] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const login = (e) => {
    e.preventDefault();

    if (user.email === "" || user.password === "") {
      alert("Please fill all fields");
      return;
    }

    alert("Login Successful");
    navigate("/home");
  };

  return (
    <div className="container d-flex justify-content-center align-items-center vh-100">

      <div className="card shadow p-4 login-card">

        <h2 className="text-center mb-4 text-primary">
          Login
        </h2>

        <form onSubmit={login}>

          <div className=" mb-3">
            <label>Email</label>

            <input
              type="email"
              className="form-control"
              name="email"
              placeholder="Enter Email"
              
              value={user.email}
              onChange={handleChange}
            />
          </div>

          <div className="mb-3">
            <label>Password</label>

            <input
              type="password"
              className="form-control"
              name="password"
              placeholder="Enter Password"
              value={user.password}
              onChange={handleChange}
            />
          </div>

          <button className="btn btn-primary w-100">
            Login
          </button>

        </form>

        <p className="text-center mt-3">
          Don't have an account?
          <Link to="/register"> Register</Link>
        </p>

      </div>

    </div>
  );
}

export default Login;