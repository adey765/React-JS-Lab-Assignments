import { useDispatch, useSelector } from "react-redux";
import { useState } from "react";
import { Link } from "react-router-dom";

import {
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
  applyCoupon,
  removeCoupon,
  clearCart
} from "../features/cart/cartSlice";

function Cart() {
  const dispatch = useDispatch();

  const { items, coupon } = useSelector((state) => state.cart);

  const [couponCode, setCouponCode] = useState("");
  const [couponMessage, setCouponMessage] = useState("");

  const subtotal = items.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const discount = coupon === "SAVE10" ? subtotal * 0.1 : 0;
  const total = subtotal - discount;

  const handleCoupon = () => {
    if (couponCode.trim().toUpperCase() === "SAVE10") {
      dispatch(applyCoupon("SAVE10"));
      setCouponMessage("10% discount applied!");
    } else {
      setCouponMessage("Invalid coupon code.");
    }
  };

  return (
    <div className="cart-page">
      <h1>Shopping Cart</h1>

      {items.length === 0 ? (
        <div>
          <h2>Your cart is empty!</h2>
          <Link to="/">Continue Shopping</Link>
        </div>
      ) : (
        <>
          <div className="cart-items">
            {items.map((item) => (
              <div className="cart-item" key={item.id}>
                <img src={item.image} alt={item.title} />

                <div className="cart-item-info">
                  <h3>{item.title}</h3>
                  <p>${item.price.toFixed(2)}</p>

                  <div className="quantity-controls">
                    <button onClick={() => dispatch(decreaseQuantity(item.id))}>
                      -
                    </button>

                    <span>{item.quantity}</span>

                    <button onClick={() => dispatch(increaseQuantity(item.id))}>
                      +
                    </button>
                  </div>

                  <button
                    className="remove-btn"
                    onClick={() => dispatch(removeFromCart(item.id))}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <h2>Order Summary</h2>

            <p>Subtotal: ${subtotal.toFixed(2)}</p>

            <div className="coupon-box">
              <input
                type="text"
                placeholder="Enter coupon code"
                value={couponCode}
                onChange={(e) => setCouponCode(e.target.value)}
              />

              <button onClick={handleCoupon}>Apply Coupon</button>

              {couponMessage && <p>{couponMessage}</p>}
            </div>

            <p>Discount: -${discount.toFixed(2)}</p>

            <h2>Total: ${total.toFixed(2)}</h2>

            {coupon && (
              <button
                onClick={() => {
                  dispatch(removeCoupon());
                  setCouponMessage("");
                  setCouponCode("");
                }}
              >
                Remove Coupon
              </button>
            )}

            <button onClick={() => dispatch(clearCart())}>
              Clear Cart
            </button>

            <Link to="/checkout" className="checkout-btn">
              Proceed to Checkout →
            </Link>
          </div>
        </>
      )}
    </div>
  );
}

export default Cart;