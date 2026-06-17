import { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import './App.css';

import Product from "./Components/Product";
import Header from "./Components/Header";
import Cart from "./Components/Cart";
import Checkout from "./Components/Checkout";

function App() {

  const [cart, setCart] = useState([]);

  // ADD TO CART
  const addCart = (item) => {
    setCart([...cart, { ...item, quantity: 1 }]);
  };

  // INCREASE QTY
  const increaseQty = (id) => {
    setCart(
      cart.map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  // DECREASE QTY
  const decreaseQty = (id) => {
    setCart(
      cart
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  // REMOVE ITEM
  const removeCart = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  // CLEAR CART
  const clearCart = () => {
    setCart([]);
  };

  return (
    <Router>

      <Header cart={cart} />

      <Routes>

        <Route
          path="/"
          element={
            <Product
              addCart={addCart}
              cart={cart}
            />
          }
        />

        <Route
          path="/cart"
          element={
            <Cart
              cart={cart}
              increaseQty={increaseQty}
              decreaseQty={decreaseQty}
              removeCart={removeCart}
            />
          }
        />

        <Route
          path="/checkout"
          element={
            <Checkout
              cart={cart}
              clearCart={clearCart}
            />
          }
        />

      </Routes>

    </Router>
  );
}

export default App;