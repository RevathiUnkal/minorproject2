import React, { createContext, useState, useContext } from "react";


const CartContext = createContext();


export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const [message, setMessage] = useState("");

  const addToCart = (medicine, quantity = 1) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find(item => item.name === medicine.name);
      if (existingItem) {
        // Update quantity if item already exists
        return prevCart.map(item =>
          item.name === medicine.name
            ? { ...item, quantity: (item.quantity || 1) + quantity }
            : item
        );
      } else {
        // Add new item with quantity
        return [...prevCart, { ...medicine, quantity }];
      }
    });
    setMessage(`${medicine.name} added to cart!`);
    // Clear message after 3 seconds
    setTimeout(() => setMessage(""), 3000);
  };

  const removeFromCart = (medicineName) => {
    setCart((prevCart) => prevCart.filter(item => item.name !== medicineName));
  };

  const updateQuantity = (medicineName, newQuantity) => {
    setCart((prevCart) =>
      prevCart.map(item =>
        item.name === medicineName
          ? { ...item, quantity: newQuantity }
          : item
      )
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, updateQuantity, clearCart, message }}>
      {children}
    </CartContext.Provider>
  );
};


export const useCart = () => useContext(CartContext);
