import React from "react";
// import { useCart } from "../context/Cartcontext";
import Navbar from "./components/Navbar";
import { useCart } from "./context/Cartcontext";

const Checkout = () => {
  const { cartitems, totalPrice, clearcart } = useCart();

  return (
    <>
      <Navbar />
      <div
        style={{
          maxWidth: "800px",
          margin: "50px auto",
          padding: "20px",
          backgroundColor: "#f8f9fa",
          borderRadius: "10px",
          boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
        }}
      >
        <h2
          style={{
            textAlign: "center",
            marginBottom: "20px",
            color: "#333",
            fontSize: "28px",
          }}
        >
          Checkout Summary
        </h2>

        {cartitems.length === 0 ? (
          <h3 style={{ textAlign: "center", color: "#777" }}>
            No items in your cart.
          </h3>
        ) : (
          <>
            {cartitems.map((item) => (
              <div
                key={item.id}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  backgroundColor: "#fff",
                  marginBottom: "10px",
                  padding: "10px 15px",
                  borderRadius: "6px",
                }}
              >
                <div>
                  <h4 style={{ margin: "0 0 5px 0" }}>{item.product}</h4>
                  <p style={{ margin: "0", color: "#666" }}>{item.model}</p>
                </div>
                <strong style={{ color: "#007bff" }}>₹{item.price}</strong>
              </div>
            ))}

            <div
              style={{
                borderTop: "2px solid #ddd",
                paddingTop: "15px",
                marginTop: "20px",
                textAlign: "right",
              }}
            >
              <h2 style={{ marginBottom: "10px", color: "#333" }}>
                Total: ₹{parseFloat(totalPrice).toFixed(2)}
              </h2>

              <button
                onClick={() => {
                  alert("Order Placed Successfully!");
                  clearcart();
                }}
                style={{
                  backgroundColor: "#28a745",
                  color: "#fff",
                  border: "none",
                  padding: "10px 20px",
                  borderRadius: "6px",
                  cursor: "pointer",
                  fontWeight: "bold",
                  marginRight: "10px",
                }}
              >
                Place Order
              </button>

              <button
                onClick={clearcart}
                style={{
                  backgroundColor: "#dc3545",
                  color: "#fff",
                  border: "none",
                  padding: "10px 20px",
                  borderRadius: "6px",
                  cursor: "pointer",
                  fontWeight: "bold",
                }}
              >
                Clear Cart
              </button>
            </div>
          </>
        )}
      </div>
    </>
  );
};

export default Checkout;
