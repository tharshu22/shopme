import { useState } from "react";
import "./ManageOrders.css";

function ManageOrders() {

  const [orders, setOrders] = useState([
    {
      id: 1001,
      customer: "Rahul",
      product: "Nike Running Shoes",
      amount: "₹3,499",
      status: "Pending"
    },
    {
      id: 1002,
      customer: "Priya",
      product: "iPhone 16",
      amount: "₹79,999",
      status: "Shipped"
    },
    {
      id: 1003,
      customer: "Arun",
      product: "Smart Watch",
      amount: "₹4,999",
      status: "Delivered"
    }
  ]);

  const changeStatus = (id) => {

    const updated = orders.map((order) => {

      if (order.id === id) {

        if (order.status === "Pending") {
          return { ...order, status: "Shipped" };
        }

        if (order.status === "Shipped") {
          return { ...order, status: "Delivered" };
        }

      }

      return order;

    });

    setOrders(updated);

  };

  return (

    <div className="manage-orders">

      <h1>📦 Manage Orders</h1>

      <table>

        <thead>

          <tr>
            <th>Order ID</th>
            <th>Customer</th>
            <th>Product</th>
            <th>Amount</th>
            <th>Status</th>
            <th>Action</th>
          </tr>

        </thead>

        <tbody>

          {orders.map((order) => (

            <tr key={order.id}>

              <td>{order.id}</td>

              <td>{order.customer}</td>

              <td>{order.product}</td>

              <td>{order.amount}</td>

              <td>
                <span className={order.status.toLowerCase()}>
                  {order.status}
                </span>
              </td>

              <td>

                <button
                  className="status-btn"
                  onClick={() => changeStatus(order.id)}
                  disabled={order.status === "Delivered"}
                >
                  Update Status
                </button>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>

  );
}

export default ManageOrders;