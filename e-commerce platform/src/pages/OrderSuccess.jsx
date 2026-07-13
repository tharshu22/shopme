import { useContext, useMemo } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import "./OrderSuccess.css";

function OrderSuccess() {
  const { clearCart } = useContext(CartContext);

  const orderId = useMemo(() => {
    return "SM-" + Date.now().toString().slice(-8);
  }, []);

  const today = new Date();

  const deliveryDate = new Date();
  deliveryDate.setDate(today.getDate() + 5);

  const formatDate = (date) => {
    return date.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  return (
    <div className="success-page">

      <div className="success-card">

        <div className="success-icon">✔</div>

        <h1>Order Placed Successfully!</h1>

        <p className="message">
          Thank you for shopping with <strong>SHOP ME</strong>.
          Your order has been confirmed.
        </p>

        <div className="order-details">

          <div className="detail">
            <span>Order ID</span>
            <strong>{orderId}</strong>
          </div>

          <div className="detail">
            <span>Order Date</span>
            <strong>{formatDate(today)}</strong>
          </div>

          <div className="detail">
            <span>Estimated Delivery</span>
            <strong>{formatDate(deliveryDate)}</strong>
          </div>

          <div className="detail">
            <span>Status</span>
            <strong className="status">Confirmed</strong>
          </div>

        </div>

        <div className="buttons">

          <Link to="/home">
            <button
              className="shop-btn"
              onClick={clearCart}
            >
              Continue Shopping
            </button>
          </Link>

          <Link to="/orders">
            <button className="order-btn">
              View Orders
            </button>
          </Link>

        </div>

      </div>

    </div>
  );
}

export default OrderSuccess;