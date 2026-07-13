import { Link } from "react-router-dom";
import "./Orders.css";

function Orders() {

  const orders = [
    {
      id: "#1001",
      product: "Nike Running Shoes",
      image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500",
      price: "₹3,499",
      status: "Delivered",
      date: "05 July 2026"
    },
    {
      id: "#1002",
      product: "Smart Watch",
      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500",
      price: "₹4,999",
      status: "Shipped",
      date: "06 July 2026"
    },
    {
      id: "#1003",
      product: "iPhone 16",
      image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500",
      price: "₹79,999",
      status: "Pending",
      date: "07 July 2026"
    }
  ];

  return (
    <div className="orders-page">
  
      <nav className="navbar">
  
        <div className="logo">
          🛍️ SHOP ME
        </div>
  
        <div className="nav-links">
          <Link to="/home">Home</Link>
          <Link to="/products">Products</Link>
          <Link to="/orders">Orders</Link>
          <Link to="/cart">Cart</Link>
          <Link to="/profile">Profile</Link>
        </div>
  
      </nav>
  
      <div className="orders-container">
  
        <div className="orders-header">
          <div>
            <h1>My Orders</h1>
            <p>Track and manage all your recent purchases.</p>
          </div>
  
          <div className="order-count">
            {orders.length} Orders
          </div>
        </div>
  
        {orders.map((order) => (
  
          <div className="order-card" key={order.id}>
  
            <img src={order.image} alt={order.product} />
  
            <div className="order-info">
  
              <h3>{order.product}</h3>
  
              <p><strong>Order ID:</strong> {order.id}</p>
  
              <p><strong>Price:</strong> {order.price}</p>
  
              <p><strong>Date:</strong> {order.date}</p>
  
              <div className="status-row">
                <span>Status</span>
  
                <span className={`status ${order.status.toLowerCase()}`}>
                  {order.status}
                </span>
              </div>
  
            </div>
  
            <div className="order-actions">
  
            <Link to={`/order/${order.id.replace("#", "")}`}>
  <button className="details-btn">
    View Details
  </button>
</Link>
  
              
  
            </div>
  
          </div>
  
        ))}
  
      </div>
  
    </div>
  );
}
export default Orders;