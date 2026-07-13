import { createContext, useState } from "react";

export const CartContext = createContext();

function CartProvider({ children }) {

  const [cartItems, setCartItems] = useState([]);

  const addToCart = (product) => {

    const existing = cartItems.find(
      (item) => item.id === product.id
    );

    if (existing) {

      setCartItems((prevItems) =>
        prevItems.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    
    } else {
    
      setCartItems((prevItems) => [
        ...prevItems,
        {
          ...product,
          quantity: 1,
          price: Number(product.price.replace(/[₹,]/g, ""))
        }
      ]);
    
    }

  };

  const increase = (id) => {

    setCartItems(
      cartItems.map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );

  };

  const decrease = (id) => {

    setCartItems(
      cartItems.map((item) =>
        item.id === id && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
    );

  };

  const removeItem = (id) => {

    setCartItems(
      cartItems.filter((item) => item.id !== id)
    );

  };
  const clearCart = () => {
    setCartItems([]);
  };

  return (

    <CartContext.Provider
    value={{
      cartItems,
      addToCart,
      increase,
      decrease,
      removeItem,
      clearCart
    }}
    >

      {children}

    </CartContext.Provider>

  );

}

export default CartProvider;