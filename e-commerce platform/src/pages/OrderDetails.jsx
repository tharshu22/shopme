import { useParams, Link } from "react-router-dom";
import "./OrderDetails.css";

function OrderDetails() {

  const { id } = useParams();

  return (
    <div className="details-page">

      <div className="details-card">

        <h1>Order Details</h1>

        <p><strong>Order ID:</strong> #{id}</p>

        <p><strong>Status:</strong> Processing</p>

        <p><strong>Estimated Delivery:</strong> 15 July 2026</p>

        <p><strong>Payment:</strong> Online Payment</p>

        <p><strong>Shipping Address:</strong></p>

        <p>
          No.25, Anna Nagar,<br/>
          Chennai - 600040,<br/>
          Tamil Nadu
        </p>

        <Link to="/orders">
          <button className="back-btn">
            ← Back to Orders
          </button>
        </Link>

      </div>

    </div>
  );
}

export default OrderDetails;