
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

function Header() {
  const cartItems = useSelector((state) => state.cart.items);

  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const user = useSelector((state) => state.auth.user);

  return (
    <header className="header">
      <Link to="/" className="logo">
        ShopEase
      </Link>

      <nav>
        <Link to="/">Home</Link>
        <Link to="/orders">Orders</Link>
        <Link to="/cart" className="cart-link">
          Cart ({cartCount})
        </Link>

        {user ? (
          <Link to="/dashboard">My Account</Link>
        ) : (
          <Link to="/login">Login</Link>
        )}
      </nav>
    </header>
  );
}

export default Header;
