import React from "react";
import products from "../Data/ProductData";
import { useNavigate } from "react-router-dom";

function Product({ addCart, cart }) {

  const navigate = useNavigate();

  return (
    <div>
      {products.map((item) => {

        // CHECK ITEM IN CART
        const isInCart = cart.some((c) => c.id === item.id);

        return (
          <div key={item.id}>

            <img
              src={item.image}
              alt={item.name}
              style={{
                width: "200px",
                height: "200px",
                borderRadius: "10px",
              }}
            />

            <h3>{item.name}</h3>

            <p>{item.description}</p>

            <p>₹{item.price}</p>

            {/* ADD TO CART / GO TO CART */}
            {isInCart ? (
              <button onClick={() => navigate("/cart")}>
                Go To Cart
              </button>
            ) : (
              <button onClick={() => addCart(item)}>
                Add To Cart
              </button>
            )}

            {/* BUY NOW */}
            <button
              onClick={() =>
                navigate("/checkout", {
                  state: { buyNowItem: item }
                })
              }
            >
              Buy Now
            </button>

          </div>
        );
      })}
    </div>
  );
}

export default Product;