import { Link } from "react-router-dom";
import "./AdminDashboard.css";

function AdminDashboard() {
  return (
    <div className="dashboard">

      {/* Navbar */}

      <nav className="dashboard-navbar">

        <h2>🛍️ SHOP ME ADMIN</h2>

        <Link to="/">
          <button className="logout-btn">Logout</button>
        </Link>

      </nav>

      {/* Dashboard Cards */}

      <div className="dashboard-container">

        <div className="card">
          <h3>📦 Total Products</h3>
          <h1>120</h1>
        </div>

        <div className="card">
          <h3>🛒 Total Orders</h3>
          <h1>85</h1>
        </div>

        <div className="card">
          <h3>👥 Total Users</h3>
          <h1>40</h1>
        </div>

        <div className="card">
          <h3>💰 Revenue</h3>
          <h1>₹2,50,000</h1>
        </div>

      </div>

      {/* Action Buttons */}

      <div className="actions">

        <Link to="/addproduct">
          <button>➕ Add Product</button>
        </Link>

        <Link to="/viewproducts">
        <button>📋 View Products</button>
        </Link>

        <Link to="/manageorders">
        <button>📦 Manage Orders</button>
        </Link>

        <Link to="/manageusers">
        <button>👥 Manage Users</button>
        </Link>

      </div>

    </div>
  );
}

export default AdminDashboard;