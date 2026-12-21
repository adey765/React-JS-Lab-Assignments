
import { useState, useEffect } from "react";
import {
  PieChart, Pie, Cell, Tooltip, Legend,
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  LineChart, Line, ResponsiveContainer
} from "recharts";
import "./App.css";

const COLORS = [
  "#6366f1", "#ec4899", "#14b8a6",
  "#f59e0b", "#8b5cf6", "#ef4444"
];

const categories = [
  "Food", "Travel", "Shopping",
  "Bills", "Education", "Health", "Other"
];

function App() {
  const [transactions, setTransactions] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("transactions")) || [];
    } catch {
      return [];
    }
  });

  const [type, setType] = useState("Expense");
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");
  const [date, setDate] = useState(
    new Date().toISOString().split("T")[0]
  );
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    localStorage.setItem(
      "transactions",
      JSON.stringify(transactions)
    );
  }, [transactions]);

  function addTransaction(e) {
    e.preventDefault();

    const newTransaction = {
      id: Date.now(),
      type,
      description,
      amount: Number(amount),
      category,
      date
    };

    setTransactions([newTransaction, ...transactions]);

    setDescription("");
    setAmount("");
    setCategory("Food");
    setType("Expense");
  }

  function deleteTransaction(id) {
    setTransactions(
      transactions.filter((item) => item.id !== id)
    );
  }

  function exportCSV() {
    const headers = [
      "Description", "Type", "Category", "Amount", "Date"
    ];

    const rows = transactions.map((item) => [
      item.description,
      item.type,
      item.category,
      item.amount,
      item.date
    ]);

    const csvContent = [
      headers,
      ...rows
    ].map((row) => row.join(",")).join("\n");

    const blob = new Blob([csvContent], {
      type: "text/csv;charset=utf-8;"
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "expense-report.csv";
    link.click();

    URL.revokeObjectURL(url);
  }

  const currentMonth = new Date().toISOString().slice(0, 7);

  const monthlyTransactions = transactions.filter(
    (item) => item.date.startsWith(currentMonth)
  );

  const totalIncome = monthlyTransactions
    .filter((item) => item.type === "Income")
    .reduce((sum, item) => sum + item.amount, 0);

  const totalExpense = monthlyTransactions
    .filter((item) => item.type === "Expense")
    .reduce((sum, item) => sum + item.amount, 0);

  const balance = totalIncome - totalExpense;

  const filteredTransactions = transactions.filter(
    (item) =>
      filter === "All" || item.category === filter
  );

  const categoryData = categories.map((cat) => ({
    name: cat,
    value: monthlyTransactions
      .filter(
        (item) =>
          item.type === "Expense" && item.category === cat
      )
      .reduce((sum, item) => sum + item.amount, 0)
  })).filter((item) => item.value > 0);

  const barData = [{
    name: "This Month",
    Income: totalIncome,
    Expenses: totalExpense
  }];

  const dailyData = {};

  monthlyTransactions
    .filter((item) => item.type === "Expense")
    .forEach((item) => {
      dailyData[item.date] =
        (dailyData[item.date] || 0) + item.amount;
    });

  const lineData = Object.keys(dailyData)
    .sort()
    .map((day) => ({
      date: day.slice(8, 10),
      expense: dailyData[day]
    }));

  return (
    <div className="app">
      <header className="header">
        <div>
          <h1>Expense Tracker</h1>
          <p>Manage your money, track your future.</p>
        </div>
        <button onClick={exportCSV} className="export-btn">
          Export CSV
        </button>
      </header>

      <main>
        <section className="summary">
          <div className="summary-card income">
            <h3>Total Income</h3>
            <h2>₹{totalIncome.toFixed(2)}</h2>
          </div>

          <div className="summary-card expense">
            <h3>Total Expenses</h3>
            <h2>₹{totalExpense.toFixed(2)}</h2>
          </div>

          <div className="summary-card balance">
            <h3>Monthly Balance</h3>
            <h2>₹{balance.toFixed(2)}</h2>
          </div>
        </section>

        <section className="form-section">
          <h2>Add Transaction</h2>

          <form onSubmit={addTransaction}>
            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
            >
              <option>Expense</option>
              <option>Income</option>
            </select>

            <input
              type="text"
              placeholder="Description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
            />

            <input
              type="number"
              placeholder="Amount (₹)"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              min="0.01"
              step="0.01"
              required
            />

            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              {categories.map((cat) => (
                <option key={cat}>{cat}</option>
              ))}
            </select>

            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
            />

            <button type="submit">Add Transaction</button>
          </form>
        </section>

        <section className="charts">
          <div className="chart-card">
            <h2>Expense by Category</h2>
            {categoryData.length > 0 ? (
              <ResponsiveContainer width="100%" height={280}>
                <PieChart>
                  <Pie
                    data={categoryData}
                    dataKey="value"
                    nameKey="name"
                    outerRadius={90}
                    label
                  >
                    {categoryData.map((entry, index) => (
                      <Cell
                        key={entry.name}
                        fill={COLORS[index % COLORS.length]}
                      />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <p className="empty">No expense data yet.</p>
            )}
          </div>

          <div className="chart-card">
            <h2>Income vs Expenses</h2>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={barData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="Income" fill="#16a34a" />
                <Bar dataKey="Expenses" fill="#ef4444" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="chart-card full-chart">
            <h2>Daily Expense Trend</h2>
            {lineData.length > 0 ? (
              <ResponsiveContainer width="100%" height={280}>
                <LineChart data={lineData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis />
                  <Tooltip />
                  <Line
                    type="monotone"
                    dataKey="expense"
                    stroke="#6366f1"
                    strokeWidth={3}
                  />
                </LineChart>
              </ResponsiveContainer>
            ) : (
              <p className="empty">No daily expense data yet.</p>
            )}
          </div>
        </section>

        <section className="transactions">
          <div className="transaction-heading">
            <h2>Transaction History</h2>

            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            >
              <option value="All">All Categories</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          {filteredTransactions.length === 0 ? (
            <p className="empty">No transactions found.</p>
          ) : (
            filteredTransactions.map((item) => (
              <div className="transaction-item" key={item.id}>
                <div>
                  <h3>{item.description}</h3>
                  <p>{item.category} • {item.date}</p>
                </div>

                <strong className={item.type.toLowerCase()}>
                  {item.type === "Income" ? "+" : "-"}
                  ₹{item.amount.toFixed(2)}
                </strong>

                <button
                  className="delete-btn"
                  onClick={() => deleteTransaction(item.id)}
                >
                  Delete
                </button>
              </div>
            ))
          )}
        </section>
      </main>
    </div>
  );
}

export default App;
