import { createContext, useState } from "react";

export const OrderContext = createContext();

function OrderProvider({ children }) {

  const [orders, setOrders] = useState([]);

  const placeOrder = (items) => {

    const newOrder = {
      id: Date.now(),
      items,
      date: new Date().toLocaleString(),
      status: "Confirmed"
    };

    setOrders((prev) => [...prev, newOrder]);
  };

  return (
    <OrderContext.Provider
      value={{
        orders,
        placeOrder
      }}
    >
      {children}
    </OrderContext.Provider>
  );
}

export default OrderProvider;