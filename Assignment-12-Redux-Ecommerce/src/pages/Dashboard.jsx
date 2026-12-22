
import { useSelector, useDispatch } from "react-redux";
import { logout } from "../features/auth/authSlice";
import { Link, useNavigate } from "react-router-dom";

function Dashboard() {
  const user = useSelector((state) => state.auth.user);
  const orders = useSelector((state) => state.orders.orders);
  const cartItems = useSelector((state) => state.cart.items);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  const totalSpent = orders.reduce(
    (total, order) => total + order.total,
    0
  );

  return (
    <div className="dashboard-page">
      <h1>My Dashboard</h1>

      <h2>Welcome, {user?.name || "Customer"}!</h2>
      <p>Manage your ShopEase account here.</p>

      <div className="dashboard-stats">
        <div className="dashboard-stat">
          <h3>{orders.length}</h3>
          <p>Total Orders</p>
        </div>

        <div className="dashboard-stat">
          <h3>{cartItems.length}</h3>
          <p>Cart Items</p>
        </div>

        <div className="dashboard-stat">
          <h3>${totalSpent.toFixed(2)}</h3>
          <p>Total Spent</p>
        </div>
      </div>

      <div className="dashboard-links">
        <Link to="/orders">View My Orders</Link>
        <Link to="/cart">View Shopping Cart</Link>
        <Link to="/">Continue Shopping</Link>
      </div>

      <button onClick={handleLogout}>Logout</button>
    </div>
  );
}

export default Dashboard;
