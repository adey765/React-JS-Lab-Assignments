
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, Link } from "react-router-dom";
import { addOrder } from "../features/orders/ordersSlice";
import { clearCart } from "../features/cart/cartSlice";

function Checkout() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const items = useSelector((state) => state.cart.items);
  const user = useSelector((state) => state.auth.user);

  const subtotal = items.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const coupon = useSelector((state) => state.cart.coupon);
  const discount = coupon === "SAVE10" ? subtotal * 0.1 : 0;
  const total = subtotal - discount;

  const placeOrder = () => {
    if (!user) {
      navigate("/login");
      return;
    }

    if (items.length === 0) {
      alert("Your cart is empty!");
      return;
    }

    dispatch(
      addOrder({
        items: [...items],
        total,
        status: "Placed"
      })
    );

    dispatch(clearCart());

    alert("Order placed successfully!");
    navigate("/orders");
  };

  return (
    <div className="checkout-page">
      <h1>Checkout</h1>

      {!user ? (
        <>
          <p>Please login before placing your order.</p>
          <Link to="/login">Login Now</Link>
        </>
      ) : items.length === 0 ? (
        <>
          <h2>Your cart is empty.</h2>
          <Link to="/">Continue Shopping</Link>
        </>
      ) : (
        <>
          <h2>Order Summary</h2>

          {items.map((item) => (
            <div key={item.id} className="checkout-item">
              <p>
                {item.title} × {item.quantity}
              </p>
              <p>
                ${(item.price * item.quantity).toFixed(2)}
              </p>
            </div>
          ))}

          <hr />

          <h3>Subtotal: ${subtotal.toFixed(2)}</h3>
          <h3>Discount: -${discount.toFixed(2)}</h3>
          <h2>Total: ${total.toFixed(2)}</h2>

          <button onClick={placeOrder}>
            Place Order
          </button>
        </>
      )}
    </div>
  );
}

export default Checkout;

