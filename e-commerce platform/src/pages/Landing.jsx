import { Link } from "react-router-dom";
import "./Landing.css";

function Landing() {
  return (
    <div className="landing">

      <nav className="navbar">
        <div className="logo">
              SHOP ME 🛍️
        </div>

        <div className="nav-links">
        <Link to="/home">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>

          <Link to="/login">
            <button className="login-btn">Login</button>
          </Link>

          <Link to="/register">
            <button className="register-btn">Register</button>
          </Link>
        </div>
      </nav>

      <section className="hero">

        <div className="hero-text">

          <h1>
            Discover Something New Every Day
          </h1>

          <p>
            Explore a wide range of products and find the perfect items for your needs. From fashion to electronics, we have it all. Start your shopping journey with us today!
          </p>

          <Link to="/login">
            <button className="shop-btn">
              Find Your Product
            </button>
          </Link>

        </div>

        <div className="hero-image">
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRGoUfyS99CVVO4BRMHmvSEokdTyKrGD1GXcdYL7pRvuA&s=10"
            alt="Shopping"
          />
        </div>

      </section>

    </div>
  );
}

export default Landing;