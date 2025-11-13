// import React from 'react'
// import { NavLink } from 'react-router-dom'
// import UserCart from '../UserCart'
// import { useCart } from '../context/Cartcontext'
// const Navbar = () => {
//   const{cartitems}=useCart();
//   return (
//     <>
//     <div className='navsection'>
//         <div className="title">
//         <h2>E-Mart Application</h2>
//         </div>
//         <div className="search">
//         <input type="text" placeholder='search...' />  
//          </div>
//       <div className="user">
//         <div className="user-details">Sign/Signout</div>
//         <NavLink to={'/cart'}><div className="cart">Cart <span>
//           {cartitems.length}</span></div></NavLink>    
//         </div>
//          </div>
    
//     <div className="subMenu">
//       <ul>
//         <NavLink to={'/mobiles'}><li>Mobiles</li></NavLink>
//         <NavLink to={'/computers'}> <li>Computers</li></NavLink>
//         <NavLink to={'/books'}><li>Books</li></NavLink>
//         <NavLink to={'/fridges'}><li>Fridges</li></NavLink>
//         <NavLink to={'/furniture'}> <li>Furniture</li></NavLink>
//         <NavLink to={'/kitchen'}> <li>Kitchen</li></NavLink>
//         <NavLink to={'/mens'}><li>Mens wear</li></NavLink>
//         <NavLink to={'/woman'}><li>Womens wear</li></NavLink>
//         <NavLink to={'/speakers'}><li>Speakers</li></NavLink>
//         <NavLink to={'/ac'}> <li>Acs</li></NavLink>
//         <NavLink to={'/tv'}> <li>Tvs</li></NavLink>
//         <NavLink to={'/watches'}>  <li>Watches</li></NavLink>
    
//       </ul>
//     </div>
//     </>
//   )
// }

// export default Navbar

import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useCart } from "../context/Cartcontext";
import { useAuth } from "../context/Authcontext";

const Navbar = () => {
  const { cartitems } = useCart();
  const { user, login, logout } = useAuth();
  const navigate = useNavigate();

  function handleAuth() {
    if (user) {
      logout();
      navigate("/");
    } else {
      navigate("/login");
    }
  }

  const navStyle = {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "15px 30px",
    backgroundColor: "#007bff",
    color: "white",
    boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
  };

  const linkStyle = {
    color: "black",
    textDecoration: "none",
    fontWeight: "500",
    margin: "0 10px",
    padding: "6px 10px",
    borderRadius: "6px",
  };

  const activeStyle = {
    backgroundColor: "white",
    color: "#007bff",
    fontWeight: "bold",
  };

  const subMenuStyle = {
    display: "flex",
    justifyContent: "center",
    backgroundColor: "#f8f9fa",
    padding: "10px",
    borderTop: "1px solid #ddd",
    borderBottom: "1px solid #ddd",
  };

  return (
    <>
      <div style={navStyle}>
        <h2 style={{ cursor: "pointer" }} onClick={() => navigate("/")}>
          🛒 E-Mart
        </h2>

        {/* <input
          type="text"
          placeholder="Search..."
          style={{
            padding: "8px 12px",
            borderRadius: "6px",
            border: "none",
            width: "250px",
          }}
        /> */}

        <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
          <button
            onClick={handleAuth}
            style={{
              padding: "8px 16px",
              backgroundColor: user ? "#dc3545" : "#28a745",
              color: "white",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer",
              fontWeight: "500",
            }}
          >
            {user ? "Logout" : "Login"}
          </button>

          <NavLink
            to="/cart"
            style={({ isActive }) =>
              isActive ? { ...linkStyle, ...activeStyle } : linkStyle
            }
          >
            Cart 🛍️ ({cartitems.length})
          </NavLink>
        </div>
      </div>

      <div style={subMenuStyle}>
        {[
          "mobiles",
          "computers",
          "books",
          "fridges",
          "furniture",
          "kitchen",
          "mens",
          "woman",
          "speakers",
          "ac",
          "tv",
          "watches",
        ].map((item) => (
          <NavLink
            key={item}
            to={`/${item}`}
            style={({ isActive }) =>
              isActive ? { ...linkStyle, ...activeStyle } : linkStyle
            }
          >
            {item.charAt(0).toUpperCase() + item.slice(1)}
          </NavLink>
        ))}
      </div>
    </>
  );
};

export default Navbar;
