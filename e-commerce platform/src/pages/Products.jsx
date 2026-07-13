import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { useState, useEffect } from "react";
import products from "../data/products";
import "./Products.css";

function Products() {
  const navigate = useNavigate();

  const [searchParams] = useSearchParams();

  const category = searchParams.get("category") || "";
  const searchQuery = searchParams.get("search") || "";

  const [search, setSearch] = useState(searchQuery);

  useEffect(() => {
    setSearch(searchQuery);
  }, [searchQuery]);

  const handleSearch = () => {
    const keyword = search.trim();

    if (keyword) {
      navigate(`/products?search=${encodeURIComponent(keyword)}`);
    } else {
      navigate("/products");
    }
  };

  const filteredProducts = products.filter((product) => {
    const productName = (product.name || "").toLowerCase();
    const productCategory = (product.category || "").toLowerCase();
  
    const matchCategory = category
      ? productCategory === category.toLowerCase()
      : true;
  
    const matchSearch =
      productName.includes(search.toLowerCase()) ||
      productCategory.includes(search.toLowerCase());
  
    return matchCategory && matchSearch;
  });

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
  
      <div className="products-page">
  <div className="products-grid">
    {filteredProducts.length > 0 ? (
      filteredProducts.map((item) => (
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
            View Details
          </button>
        </div>
      ))
    ) : (
      <div className="no-products">
        <h2>😔 No Products Found</h2>

        <p>
          Try searching with a different keyword or choose another category.
        </p>

        <button
          className="back-btn"
          onClick={() => navigate("/products")}
        >
          View All Products
        </button>
      </div>
    )}
  </div>
</div>
    </>
  );
}

export default Products;