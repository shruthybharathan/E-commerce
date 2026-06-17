import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./Checkout.css";

function Checkout({ cart, clearCart }) {

    const navigate = useNavigate();
    const location = useLocation();

    // BUY NOW ITEM
    const buyNowItem = location.state?.buyNowItem;

    // SHOW BUY NOW ITEM OR CART ITEMS
    const items = buyNowItem
        ? [{ ...buyNowItem, quantity: 1 }]
        : cart;

    // ADDRESS DETAILS
    const [name, setName] = useState("");
    const [phone, setPhone] = useState("");
    const [address, setAddress] = useState("");
    const [pincode, setPincode] = useState("");

    // PRICE CALCULATION
    const subtotal = items.reduce((total, item) => total + item.price * item.quantity, 0);
    const gst = subtotal * 0.18;
    const deliveryFee = 40;
    const totalAmount = subtotal + gst + deliveryFee;

    // PLACE ORDER
    const handlePlaceOrder = () => {
        if (!name || !phone || !address || !pincode) {
            alert("Please fill all details");
            return;
        }
        alert("Order Placed Successfully 🎉");
        clearCart();
        navigate("/");
    };

    return (
        <div className="checkout-page">

            <h1 className="checkout-title">
                <span>🛍️</span> Checkout
            </h1>

            <div className="checkout-grid">

                {/* ── LEFT COLUMN ── */}
                <div>

                    {/* DELIVERY ADDRESS */}
                    <div className="checkout-card">
                        <h2 className="checkout-card-title">📦 Delivery Address</h2>

                        <div className="checkout-field">
                            <label>Full Name</label>
                            <input
                                type="text"
                                placeholder="Enter your name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                            />
                        </div>

                        <div className="checkout-field">
                            <label>Phone Number</label>
                            <input
                                type="number"
                                placeholder="Enter phone number"
                                value={phone}
                                onChange={(e) => setPhone(e.target.value)}
                            />
                        </div>

                        <div className="checkout-field">
                            <label>Full Address</label>
                            <textarea
                                placeholder="House No., Street, Area, City"
                                value={address}
                                onChange={(e) => setAddress(e.target.value)}
                            />
                        </div>

                        <div className="checkout-field">
                            <label>Pincode</label>
                            <input
                                type="number"
                                placeholder="Enter pincode"
                                value={pincode}
                                onChange={(e) => setPincode(e.target.value)}
                            />
                        </div>
                    </div>

                    {/* PAYMENT METHOD */}
                    <div className="checkout-card" style={{ marginTop: "24px" }}>
                        <h2 className="checkout-card-title">💳 Payment Method</h2>

                        <label className="payment-option">
                            <input type="radio" name="payment" defaultChecked />
                            <span className="payment-option-label">Cash On Delivery</span>
                            <span className="payment-option-icon">💵</span>
                        </label>

                        <label className="payment-option">
                            <input type="radio" name="payment" />
                            <span className="payment-option-label">UPI</span>
                            <span className="payment-option-icon">📱</span>
                        </label>

                        <label className="payment-option">
                            <input type="radio" name="payment" />
                            <span className="payment-option-label">Credit / Debit Card</span>
                            <span className="payment-option-icon">💳</span>
                        </label>
                    </div>

                </div>

                {/* ── RIGHT COLUMN ── */}
                <div>

                    {/* ORDER SUMMARY */}
                    <div className="checkout-card">
                        <h2 className="checkout-card-title">🧾 Order Summary</h2>

                        {items.map((item) => (
                            <div className="checkout-item" key={item.id}>
                                <img src={item.image} alt={item.name} />
                                <div className="checkout-item-info">
                                    <p className="checkout-item-name">{item.name}</p>
                                    <p className="checkout-item-meta">
                                        ₹{item.price} × {item.quantity}
                                    </p>
                                </div>
                                <span className="checkout-item-total">
                                    ₹{item.price * item.quantity}
                                </span>
                            </div>
                        ))}
                    </div>

                    {/* PRICE DETAILS */}
                    <div className="checkout-card" style={{ marginTop: "24px" }}>
                        <h2 className="checkout-card-title">🏷️ Price Details</h2>

                        <div className="price-row">
                            <span>Subtotal</span>
                            <span>₹{subtotal.toFixed(2)}</span>
                        </div>

                        <div className="price-row">
                            <span>GST (18%)</span>
                            <span>₹{gst.toFixed(2)}</span>
                        </div>

                        <div className="price-row">
                            <span>Delivery Fee</span>
                            <span>₹{deliveryFee}</span>
                        </div>

                        <div className="price-total-row">
                            <span className="label">Total Amount : </span>
                            <span className="amount">₹{totalAmount.toFixed(2)}</span>
                        </div>

                        <button
                            id="place-order-btn"
                            className="place-order-btn"
                            onClick={handlePlaceOrder}
                        >
                            Place Order →
                        </button>
                    </div>

                </div>

            </div>

        </div>
    );
}

export default Checkout;