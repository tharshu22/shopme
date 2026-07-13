import { useState ,useContext} from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import products from "../data/products";
import { CartContext } from "../context/CartContext";
import "./ProductDetails.css";

function ProductDetails() {
  
  const { id } = useParams();


  const [quantity, setQuantity] = useState(1);

  const increase = () => {
    setQuantity(quantity + 1);
  };
  
  const decrease = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };
  
   const navigate =useNavigate();
  const product = products.find(
    (item) => item.id === Number(id)
  );
  const { addToCart } = useContext(CartContext);
  if (!product) {
    return <h2 style={{ padding: "40px" }}>Product Not Found</h2>;
  }

  return (
    <div className="details-page">

      {/* Navbar */}

      <nav className="navbar">

        <div className="product-logo">
          🛍️ SHOP ME
        </div>

        <div className="product-nav-links">
          <Link to="/home">Home</Link>
          <Link to="/products">Products</Link>
          <Link to="/cart">Cart</Link>
          <Link to="/profile">Profile</Link>
        </div>

      </nav>

      {/* Product Details */}

      <div className="details-container">

        <div className="product-image">

          <img
            src={product.image}
            alt={product.name}
          />

        </div>

        <div className="product-info">

          <h1>{product.name}</h1>

          <h3 className="rating">
            {product.rating}
          </h3>

          <h2 className="price">
            {product.price}
          </h2>

          <p>
            {product.description}
          </p>

          <div className="quantity">

            <button onClick={decrease}>-</button>

            <span>{quantity}</span>

            <button onClick={increase}>+</button>

          </div>

          <div className="buttons">

          <button
  className="cart-btn"
  onClick={() => {
    addToCart(product);
    alert("Product Added To Cart ✅");
  }}
>
  Add To Cart
</button>
<button
  className="buy-btn"
  onClick={() => {
    addToCart(product);
    navigate("/cart");
  }}
>
  Buy Now
</button>
           

          </div>

        </div>

      </div>

      {/* Related Products */}

      <section className="related">

        <h2>Related Products</h2>

        <div className="related-grid">

          {products
            .filter((item) => item.id !== product.id)
            .slice(0, 3)
            .map((item) => (

              <div className="related-card" key={item.id}>

                <Link
                  to={`/product/${item.id}`}
                  style={{ textDecoration: "none", color: "inherit" }}
                >

                  <img
                    src={item.image}
                    alt={item.name}
                  />

                  <h4>{item.name}</h4>

                </Link>

              </div>

            ))}

        </div>

      </section>

    </div>
  );
}

export default ProductDetails;