import { useState } from "react";
import { Link , useNavigate} from "react-router-dom";
import "./Payment.css";

function Payment() {
  const [method, setMethod] = useState("upi");
          
  const navigate = useNavigate();

  const handlePayment = () => {
    setTimeout(() => {
      navigate("/order-success");
    }, 1500);
  };
  return (
    <div className="payment-page">

      <div className="payment-card">

        <h1>💳 Payment</h1>
        <p className="subtitle">
          Choose your preferred payment method
        </p>

        <div className="payment-methods">

          <label>
            <input
              type="radio"
              value="upi"
              checked={method === "upi"}
              onChange={(e) => setMethod(e.target.value)}
            />
            UPI
          </label>

          <label>
            <input
              type="radio"
              value="card"
              checked={method === "card"}
              onChange={(e) => setMethod(e.target.value)}
            />
            Credit / Debit Card
          </label>

          <label>
            <input
              type="radio"
              value="netbanking"
              checked={method === "netbanking"}
              onChange={(e) => setMethod(e.target.value)}
            />
            Net Banking
          </label>

          <label>
            <input
              type="radio"
              value="cod"
              checked={method === "cod"}
              onChange={(e) => setMethod(e.target.value)}
            />
            Cash on Delivery
          </label>

        </div>

        {method === "upi" && (
          <input
            type="text"
            placeholder="Enter UPI ID"
            className="input-box"
          />
        )}

        {method === "card" && (
          <>
            <input
              type="text"
              placeholder="Card Number"
              className="input-box"
            />

            <input
              type="text"
              placeholder="Card Holder Name"
              className="input-box"
            />

            <div className="card-row">
              <input
                type="text"
                placeholder="MM/YY"
                className="input-box"
              />

              <input
                type="password"
                placeholder="CVV"
                className="input-box"
              />
            </div>
          </>
        )}

        {method === "netbanking" && (
          <select className="input-box">
            <option>Select Bank</option>
            <option>SBI</option>
            <option>HDFC</option>
            <option>ICICI</option>
            <option>Axis Bank</option>
          </select>
        )}

        {method === "cod" && (
          <p className="cod-msg">
            You will pay when your order is delivered.
          </p>
        )}

<button className="pay-btn" onClick={handlePayment}>
  Pay Now
</button>

        <Link to="/checkout">
          <button className="back-btn">
            ← Back to Checkout
          </button>
        </Link>

      </div>

    </div>
  );
}

export default Payment;