import React from "react";
import { useNavigate } from "react-router-dom";

function Header({ cart }) {

  const navigate = useNavigate();

  return (

    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        padding: "15px",
        background: "#eee",
        alignItems: "center"
      }}
    >

      {/* STORE TITLE */}
      <h2>My Store</h2>

      {/* CART ICON */}
      <div
        onClick={() => navigate("/cart")}
        style={{
          position: "relative",
          cursor: "pointer",
          fontSize: "30px"
        }}
      >

        🛒

        {/* CART COUNT */}
        {
          cart.length > 0 && (
            <span
              style={{
                position: "absolute",
                top: "-10px",
                right: "-10px",
                background: "red",
                color: "white",
                borderRadius: "50%",
                padding: "4px 8px",
                fontSize: "12px"
              }}
            >
              {cart.length}
            </span>
          )
        }

      </div>

    </div>
  );
}

export default Header;