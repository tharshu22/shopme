import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import products from "../data/products";
import "./Home.css";

function Home() {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");

  const categories = [
    {
      id: 1,
      name: "Electronics",
      image: "https://cdn-icons-png.flaticon.com/512/1041/1041916.png",
    },
    {
      id: 2,
      name: "Fashion",
      image: "https://cdn-icons-png.flaticon.com/512/892/892458.png",
    },
    {
      id: 3,
      name: "Shoes",
      image: "https://cdn-icons-png.flaticon.com/512/2589/2589903.png",
    },
    {
      id: 4,
      name: "Watches",
      image: "https://cdn-icons-png.flaticon.com/512/2972/2972531.png",
    },
    {
      id: 5,
      name: "Beauty",
      image: "https://cdn-icons-png.flaticon.com/512/3081/3081559.png",
    },
    {
      id: 6,
      name: "Kitchen",
      image: "https://cdn-icons-png.flaticon.com/512/3082/3082037.png",
    },
  ];

  const featuredProducts = products.filter((item) =>
    [1, 4, 9, 14].includes(item.id)
  );

  const handleSearch = () => {
    const keyword = search.trim();

    if (keyword) {
      navigate(`/products?search=${encodeURIComponent(keyword)}`);
    } else {
      navigate("/products");
    }
  };

  return (
 <>
    <nav className="navbar">
      <div className="logo">
    🛍 SHOP ME
  </div>

  <div className="search-box">
    <input
      type="text"
      placeholder="Search Products..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      onKeyDown={(e) => {
        if (e.key === "Enter") {
          handleSearch();
        }
      }}
    />

    <button onClick={handleSearch}>
      🔍
    </button>
  </div>

  <div className="nav-links">
    <Link to="/home">Home</Link>
    <Link to="/products">Products</Link>
    <Link to="/orders">Orders</Link>
    <Link to="/cart">Cart</Link>
    <Link to="/profile">Profile</Link>
  </div>
</nav>
<section className="hero">
<div className="hero-left">
  <h1>Big Billion Sale</h1>

  <h2>Up To 70% OFF</h2>

  <p>
    Shop the latest Electronics, Fashion, Shoes, Watches, Beauty and Kitchen
    products at unbeatable prices.
  </p>

  <button
    className="shop-btn"
    onClick={() => navigate("/products")}
  >
    Shop Now
  </button>
</div>

<div className="hero-right">
  <img
    src="https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=900"
    alt="SHOP ME Shopping Banner"
    loading="lazy"
  />
</div>
</section>
<section className="categories">
<h2>Shop By Category</h2>

<div className="category-grid">
  {categories.map((item) => (
    <div
      className="category-card"
      key={item.id}
      onClick={() =>
        navigate(
          `/products?category=${encodeURIComponent(
            item.name.toLowerCase()
          )}`
        )
      }
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          navigate(
            `/products?category=${encodeURIComponent(
              item.name.toLowerCase()
            )}`
          );
        }
      }}
    >
      <img src={item.image} alt={item.name} loading="lazy" />

      <h3>{item.name}</h3>
    </div>
  ))}
</div>
</section>
     <section className="featured">
  <h2>🔥 Featured Products</h2>

  <div className="product-grid">
    {featuredProducts.length > 0 ? (
      featuredProducts.map((item) => (
        <div className="product-card" key={item.id}>
          <img
            src={item.image}
            alt={item.name}
            loading="lazy"
          />

          <h3>{item.name}</h3>

          <p className="price">{item.price}</p>

          <button
            className="view-btn"
            onClick={() => navigate(`/product/${item.id}`)}
          >
            View Product
          </button>
        </div>
      ))
    ) : (
      <p className="no-products">
        No featured products available.
      </p>
    )}
  </div>
</section>
   <section className="features">
  <h2>Why Choose SHOP ME?</h2>

  <div className="feature-grid">
    <div className="feature-card">
      <span className="feature-icon">🚚</span>

      <h3>Free Delivery</h3>

      <p>Enjoy free shipping on eligible orders across India.</p>
    </div>

    <div className="feature-card">
      <span className="feature-icon">💳</span>

      <h3>Secure Payment</h3>

      <p>Your payments are protected with safe and secure checkout.</p>
    </div>

    <div className="feature-card">
      <span className="feature-icon">🔄</span>

      <h3>Easy Returns</h3>

      <p>Hassle-free 7-day return and replacement policy.</p>
    </div>

    <div className="feature-card">
      <span className="feature-icon">⭐</span>

      <h3>Top Quality</h3>

      <p>Carefully selected products from trusted brands.</p>
    </div>
  </div>
</section> 
    <footer className="footer">
  <div className="footer-content">
    <div className="footer-section">
      <h2>🛍 SHOP ME</h2>
      <p>
        Your one-stop destination for online shopping. Discover the latest
        products at the best prices with a safe and easy shopping experience.
      </p>
    </div>

    <div className="footer-section">
      <h3>Quick Links</h3>

      <Link to="/home">Home</Link>
      <Link to="/products">Products</Link>
      <Link to="/orders">Orders</Link>
      <Link to="/cart">Cart</Link>
    </div>

    <div className="footer-section">
      <h3>Customer Care</h3>

      <Link to="/contact">Contact Us</Link>
      <Link to="/about">About Us</Link>

      <p>Privacy Policy</p>
      <p>Terms &amp; Conditions</p>
    </div>
  </div>

  <hr />

  <p className="copyright">
    © {new Date().getFullYear()} SHOP ME. All Rights Reserved.
  </p>
</footer>
</>
);
}
export default Home;