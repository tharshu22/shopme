import { useContext} from "react";
import { Link ,useNavigate} from "react-router-dom";
import { CartContext } from "../context/CartContext";
import "./Cart.css";

function Cart() {
  const navigate = useNavigate();
  const {

    cartItems,
  
    increase,
  
    decrease,
  
    removeItem
  
  } = useContext(CartContext);
  
  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="cart-page">

      <nav className="navbar">
        <div className="logo">🛍️ SHOP ME</div>

        <div className="nav-links">
          <Link to="/home">Home</Link>
          <Link to="/products">Products</Link>
          <Link to="/orders">Orders</Link>
          <Link to="/cart">Cart</Link>
          <Link to="/profile">Profile</Link>
        </div>
      </nav>

      <div className="cart-container">

        <h1>🛒 My Cart</h1>

        {
          cartItems.length === 0 ? (
            <h2>Your Cart is Empty</h2>
          ) : (
            <>
              {
                cartItems.map((item) => (

                  <div className="cart-item" key={item.id}>

                    <img src={item.image} alt={item.name} />

                    <div className="item-info">

                      <h3>{item.name}</h3>

                      <p>₹ {item.price}</p>

                      <div className="qty">

                        <button onClick={() => decrease(item.id)}>
                          -
                        </button>

                        <span>{item.quantity}</span>

                        <button onClick={() => increase(item.id)}>
                          +
                        </button>

                      </div>

                    </div>

                    <button
                      className="remove-btn"
                      onClick={() => removeItem(item.id)}
                    >
                      Remove
                    </button>

                  </div>

                ))
              }

              <div className="summary">

                <h2>Total : ₹ {total}</h2>

                <button
  className="checkout-btn"
  onClick={() => navigate("/checkout")}
>
  Proceed To Checkout
</button>

              </div>

            </>
          )
        }

      </div>

    </div>
  );
}

export default Cart;