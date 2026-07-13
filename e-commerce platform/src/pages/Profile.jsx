import { Link } from "react-router-dom";
import "./Profile.css";

function Profile() {

  return (
    <div className="profile-page">

      {/* Navbar */}

      <nav className="navbar">

        <div className="logo">
          🛍️ SHOP ME
        </div>

        <div className="nav-links">
          <Link to="/home">Home</Link>
          <Link to="/products">Products</Link>
          <Link to="/cart">Cart</Link>
          <Link to="/orders">Orders</Link>
          <Link to="/profile">Profile</Link>
        </div>

      </nav>

      {/* Profile */}

      <div className="profile-container">

        <div className="profile-card">

          <img
            src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
            alt="Profile"
          />

          <h2>John Doe</h2>

          <p><strong>Email :</strong> john@gmail.com</p>

          <p><strong>Mobile :</strong> 9876543210</p>

          <p><strong>Address :</strong> Chennai, Tamil Nadu</p>

          <button className="edit-btn">
            Edit Profile
          </button>

          <Link to="/">
            <button className="logout-btn">
              Logout
            </button>
          </Link>

        </div>

      </div>

    </div>
  );
}

export default Profile;