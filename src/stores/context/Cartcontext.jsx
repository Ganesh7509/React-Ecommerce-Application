import React, { useContext, useState } from "react";

// Create the context
export const Cartcontext = React.createContext();

// Provider component
export const CartProvider = ({ children }) => {
  const [cartitems, setcartitems] = useState([]);

  // ✅ Add to cart (allows same product multiple times)
  function addtocart(item) {
    setcartitems([...cartitems, item]);
  }

  // ✅ Remove item from cart
  function removefromcart(item) {
    setcartitems(cartitems.filter((value) => value !== item));
  }

  // ✅ Calculate total price
  const totalPrice = cartitems.reduce(
    (total, item) => total + Number(item.price),
    0
  );

  // ✅ Clear cart
  function clearcart() {
    setcartitems([]);
  }

  // ✅ Provide all cart data and functions to components
  return (
    <Cartcontext.Provider
      value={{ cartitems, addtocart, removefromcart, totalPrice, clearcart }}
    >
      {children}
    </Cartcontext.Provider>
  );
};

// Custom hook for easy usage
export const useCart = () => {
  return useContext(Cartcontext);
};
