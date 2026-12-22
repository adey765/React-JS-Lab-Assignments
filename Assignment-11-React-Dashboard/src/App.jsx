
import { useState } from "react";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend
} from "recharts";
import {
  Dashboard as DashboardIcon,
  ShoppingCart,
  People,
  AttachMoney,
  TrendingUp
} from "@mui/icons-material";
import "./App.css";

const salesData = [
  { month: "Jan", revenue: 45000 },
  { month: "Feb", revenue: 52000 },
  { month: "Mar", revenue: 48000 },
  { month: "Apr", revenue: 70000 },
  { month: "May", revenue: 65000 },
  { month: "Jun", revenue: 85000 },
];

const orderData = [
  { name: "Completed", value: 65 },
  { name: "Pending", value: 20 },
  { name: "Cancelled", value: 15 },
];

const COLORS = ["#16a34a", "#f59e0b", "#ef4444"];

const initialOrders = [
  { id: 1, customer: "Rahul Sharma", product: "Laptop", amount: 55000, status: "Completed", date: "2026-12-20" },
  { id: 2, customer: "Priya Das", product: "Headphones", amount: 2500, status: "Pending", date: "2026-12-19" },
  { id: 3, customer: "Amit Roy", product: "Smartphone", amount: 22000, status: "Completed", date: "2026-12-18" },
  { id: 4, customer: "Sneha Paul", product: "Keyboard", amount: 1500, status: "Cancelled", date: "2026-12-16" },
  { id: 5, customer: "Arjun Sen", product: "Monitor", amount: 12000, status: "Pending", date: "2026-12-10" },
  { id: 6, customer: "Riya Ghosh", product: "Mouse", amount: 800, status: "Completed", date: "2026-11-25" },
];

function App() {
  const [orders] = useState(initialOrders);
  const [statusFilter, setStatusFilter] = useState("All");
  const [dateFilter, setDateFilter] = useState("All");

  // Fixed reference date for this assignment demo
  const today = new Date(2026, 11, 22);
  
  const filteredOrders = orders.filter((order) => {
    const statusMatch =
      statusFilter === "All" || order.status === statusFilter;

    const orderDate = new Date(order.date + "T00:00:00");
    const daysDifference = Math.floor(
      (today.getTime() - orderDate.getTime()) / (1000 * 60 * 60 * 24)
    );

    let dateMatch = true;

    if (dateFilter === "Last 7 Days") {
      dateMatch = daysDifference >= 0 && daysDifference <= 7;
    } else if (dateFilter === "Last 30 Days") {
      dateMatch = daysDifference >= 0 && daysDifference <= 30;
    }

    return statusMatch && dateMatch;
  });

  return (
    <div className="dashboard">
      <aside className="sidebar">
        <h2>AdminPanel</h2>
        <a href="#"><DashboardIcon /> Dashboard</a>
        <a href="#"><ShoppingCart /> Orders</a>
        <a href="#"><People /> Customers</a>
        <a href="#"><TrendingUp /> Analytics</a>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <h1>Dashboard Overview</h1>
          <span>Welcome, Admin!</span>
        </header>

        <section className="stats-grid">
          <div className="stat-card">
            <AttachMoney />
            <h3>₹8,45,000</h3>
            <p>Total Revenue</p>
          </div>
          <div className="stat-card">
            <TrendingUp />
            <h3>1,245</h3>
            <p>Total Sales</p>
          </div>
          <div className="stat-card">
            <ShoppingCart />
            <h3>856</h3>
            <p>Total Orders</p>
          </div>
          <div className="stat-card">
            <People />
            <h3>2,450</h3>
            <p>Total Customers</p>
          </div>
        </section>

        <section className="charts-grid">
          <div className="chart-card">
            <h2>Revenue Overview</h2>
            <ResponsiveContainer width="100%" height={280}>
              <LineChart data={salesData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="revenue" stroke="#6366f1" strokeWidth={3} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="chart-card">
            <h2>Order Status</h2>
            <ResponsiveContainer width="100%" height={280}>
              <PieChart>
                <Pie data={orderData} dataKey="value" nameKey="name" outerRadius={90} label>
                  {orderData.map((entry, index) => (
                    <Cell key={entry.name} fill={COLORS[index]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section className="orders-section">
          <div className="orders-heading">
            <h2>Recent Orders</h2>

            <div className="filters">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="All">All Status</option>
                <option value="Completed">Completed</option>
                <option value="Pending">Pending</option>
                <option value="Cancelled">Cancelled</option>
              </select>

              <select
                value={dateFilter}
                onChange={(e) => setDateFilter(e.target.value)}
              >
                <option value="All">All Dates</option>
                <option value="Last 7 Days">Last 7 Days</option>
                <option value="Last 30 Days">Last 30 Days</option>
              </select>
            </div>
          </div>

          <p className="order-count">
            Showing {filteredOrders.length} of {orders.length} orders
          </p>

          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Customer</th>
                  <th>Product</th>
                  <th>Amount</th>
                  <th>Date</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {filteredOrders.length > 0 ? (
                  filteredOrders.map((order) => (
                    <tr key={order.id}>
                      <td>#{order.id}</td>
                      <td>{order.customer}</td>
                      <td>{order.product}</td>
                      <td>₹{order.amount.toLocaleString("en-IN")}</td>
                      <td>{order.date}</td>
                      <td>
                        <span className={`status ${order.status.toLowerCase()}`}>
                          {order.status}
                        </span>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6">No orders found.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
