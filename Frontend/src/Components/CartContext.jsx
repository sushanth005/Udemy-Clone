import React, { createContext, useState } from "react";

export const CartContext = createContext();

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);

  const addToCart = (course) => {
    setCartItems((prev) => [...prev, course]);
  };

  const removeFromCart = (id) => {
    setCartItems((prev) => prev.filter((c) => c._id !== id));
  };

  return (
    <CartContext.Provider value={{ cartItems, addToCart, removeFromCart }}>
      {children}
    </CartContext.Provider>
  );
}
