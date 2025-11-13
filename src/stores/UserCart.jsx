import React from "react";
import Navbar from "./components/Navbar";
import { useCart } from "./context/Cartcontext";
import { useNavigate } from "react-router-dom";
const UserCart = () => {
  const navigate = useNavigate();
  const { cartitems, removefromcart,totalPrice,clearcart } = useCart();

  if (cartitems.length === 0) {
    return (
      <>
        <Navbar />
        <div className="empty-cart">
          <h1>No Products were added in the cart 🛒</h1>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div className="cart-container">
        <h1 className="cart-title">Your Shopping Cart</h1>
        <div className="cart-items">
          {cartitems.map((value) => {
            const { id, product, price, model, image } = value;
            return (
              <div className="cart-item" key={id}>
                <div className="cart-image">
                  <img src={image} alt={product} />
                </div>

                <div className="cart-info">
                  <h3 className="cart-product">{product}</h3>
                  <h2 className="cart-price">₹{price}</h2>
                  <h4 className="cart-model">{model}</h4>
                  <button
                    className="remove-btn"
                    onClick={() => removefromcart(value)}
                  >
                    Remove From Cart
                  </button>
                </div>
              </div>
            );
          })}
        </div>
        <div className="cart-total">
          <h2>Total Price: ₹{parseFloat(totalPrice).toFixed(2)}</h2>
          <button onClick={clearcart}  style={{
              backgroundColor: "#6c757d",
              color: "#fff",
              border: "none",
              padding: "10px 16px",
              borderRadius: "6px",
              marginRight: "10px",
              cursor: "pointer",
              fontWeight: "bold",
            }}>Clear Cart</button>
          <button className="checkout-btn"  onClick={() => navigate("/checkout")}
  style={{ backgroundColor: "#28a745", color: "#fff", padding: "10px 16px", borderRadius: "6px", border: "none", cursor: "pointer" }}>Proceed to Checkout</button>
        </div>
      </div>
     
    </>
  );
};

export default UserCart;
