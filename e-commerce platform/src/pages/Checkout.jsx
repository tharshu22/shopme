import { Link } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import "./Checkout.css";

function Checkout() {

  const { cartItems } = useContext(CartContext);

  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const shipping = subtotal > 0 ? 0 : 0;
  const tax = Math.round(subtotal * 0.05);
  const total = subtotal + shipping + tax;

  if (cartItems.length === 0) {
    return (
      <div className="checkout-page">
        <div className="checkout-card">
          <h1>Your Cart is Empty 🛒</h1>
          <p>Add some products before checkout.</p>

          <Link to="/products">
            <button className="payment-btn">
              Continue Shopping
            </button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout-page">

      <div className="checkout-card">

        <h1>Checkout</h1>
        <p className="subtitle">
          Review your order before payment.
        </p>

        <div className="product-list">

          {cartItems.map((item) => (

            <div className="product-item" key={item.id}>

              <img
                src={item.image}
                alt={item.name}
              />

              <div className="product-info">
                <h3>{item.name}</h3>
                <p>Qty : {item.quantity}</p>
              </div>

              <div className="price">
                ₹{(item.price * item.quantity).toLocaleString()}
              </div>

            </div>

          ))}

        </div>

        <hr />

        <div className="summary">

          <div className="row">
            <span>Items</span>
            <span>{cartItems.length}</span>
          </div>

          <div className="row">
            <span>Subtotal</span>
            <span>₹{subtotal.toLocaleString()}</span>
          </div>

          <div className="row">
            <span>Shipping</span>
            <span>Free</span>
          </div>

          <div className="row">
            <span>GST (5%)</span>
            <span>₹{tax.toLocaleString()}</span>
          </div>

          <hr />

          <div className="row total">
            <span>Total</span>
            <span>₹{total.toLocaleString()}</span>
          </div>

        </div>

        <Link to="/payment">
          <button className="payment-btn">
            Proceed to Payment →
          </button>
        </Link>

        <Link to="/cart">
          <button className="back-btn">
            ← Back to Cart
          </button>
        </Link>

      </div>

    </div>
  );
}

export default Checkout;