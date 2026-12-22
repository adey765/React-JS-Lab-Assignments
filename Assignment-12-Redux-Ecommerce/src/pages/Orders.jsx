
import { useSelector, useDispatch } from "react-redux";
import { clearOrders } from "../features/orders/ordersSlice";
import { Link } from "react-router-dom";

function Orders() {
  const orders = useSelector((state) => state.orders.orders);
  const dispatch = useDispatch();

  return (
    <div className="orders-page">
      <h1>My Orders</h1>
      <p>View your previous purchases.</p>

      {orders.length === 0 ? (
        <div className="empty-orders">
          <h2>No orders yet!</h2>
          <Link to="/">Start Shopping</Link>
        </div>
      ) : (
        <>
          {orders.map((order) => (
            <div className="order-card" key={order.id}>
              <h3>Order #{order.id}</h3>
              <p>Date: {order.orderDate}</p>
              <p>Total: ${order.total.toFixed(2)}</p>
              <p>Status: {order.status || "Placed"}</p>

              <h4>Products:</h4>

              {order.items.map((item) => (
                <p key={item.id}>
                  {item.title} × {item.quantity}
                </p>
              ))}
            </div>
          ))}

          <button onClick={() => dispatch(clearOrders())}>
            Clear Order History
          </button>
        </>
      )}
    </div>
  );
}

export default Orders;
