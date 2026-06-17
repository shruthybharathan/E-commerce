import React from "react";
import { useNavigate } from "react-router-dom";

function Cart({ cart, increaseQty, decreaseQty, removeCart }) {

    const navigate = useNavigate();

    // TOTAL PRICE
    const totalPrice = cart.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );

    return (
        <div className="cart-page">

            <h1 className="cart-heading">Cart</h1>

            {/* EMPTY CART */}
            {cart.length === 0 ? (
                <div className="cart-empty">
                    <span className="cart-empty-icon">🛒</span>
                    <h3>Your cart is empty</h3>
                    <p>Looks like you haven't added anything yet.</p>
                    <button className="cart-shop-btn" onClick={() => navigate("/")}>
                        Start Shopping
                    </button>
                </div>
            ) : (
                <>
                    {/* CART ITEMS */}
                    <div className="cart-items-list">
                        {cart.map((item) => (
                            <div className="cart-item" key={item.id}>

                                {/* PRODUCT IMAGE */}
                                <img
                                    className="cart-item-img"
                                    src={item.image}
                                    alt={item.name}
                                />

                                {/* PRODUCT INFO */}
                                <div className="cart-item-info">
                                    <h2 className="cart-item-name">{item.name}</h2>
                                    <p className="cart-item-desc">{item.description}</p>
                                    <span className="cart-item-price">₹{item.price}</span>
                                </div>

                                {/* QUANTITY + REMOVE */}
                                <div className="cart-item-actions">
                                    <div className="cart-qty-row">
                                        <button className="cart-qty-btn" onClick={() => decreaseQty(item.id)}>−</button>
                                        <span className="cart-qty-value">{item.quantity}</span>
                                        <button className="cart-qty-btn cart-qty-plus" onClick={() => increaseQty(item.id)}>+</button>
                                    </div>
                                    <p className="cart-item-subtotal">
                                        Subtotal: <strong>₹{item.price * item.quantity}</strong>
                                    </p>
                                    <button className="cart-remove-btn" onClick={() => removeCart(item.id)}>
                                        🗑 Remove
                                    </button>
                                </div>

                            </div>
                        ))}
                    </div>

                    {/* TOTAL CART PRICE */}
                    <div className="cart-summary">
                        <div className="cart-summary-info">
                            <span className="cart-summary-label">Total ({cart.length} item{cart.length > 1 ? "s" : ""})</span>
                            <span className="cart-summary-total">₹{totalPrice}</span>
                        </div>
                        <button className="cart-checkout-btn" onClick={() => navigate("/checkout")}>
                            Place Order →
                        </button>
                    </div>
                </>
            )}

        </div>
    );
}

export default Cart;