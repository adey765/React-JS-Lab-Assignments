
import { useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  Navigate,
  useNavigate
} from "react-router-dom";
import "./App.css";

// Password Strength Checker
function getPasswordStrength(password) {
  if (!password) return "";

  let score = 0;

  if (password.length >= 6) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[a-z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;

  if (score <= 2) return "Weak";
  if (score <= 4) return "Medium";
  return "Strong";
}

// Navbar Component
function Navbar({ user, logout }) {
  return (
    <nav className="navbar">
      <h2>Auth System</h2>

      <div>
        <Link to="/">Home</Link>
        <Link to="/register">Register</Link>
        <Link to="/login">Login</Link>

        {user && <Link to="/dashboard">Dashboard</Link>}

        {user && (
          <button onClick={logout}>Logout</button>
        )}
      </div>
    </nav>
  );
}

// Home Component
function Home() {
  return (
    <div className="container">
      <h1>Welcome to Authentication System</h1>
      <p>Register or login to access your dashboard.</p>

      <Link to="/register">
        <button>Get Started</button>
      </Link>
    </div>
  );
}

// Register Component
function Register({ users, setUsers }) {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const strength = getPasswordStrength(password);

  function handleRegister(e) {
    e.preventDefault();

    if (password.length < 6) {
      alert("Password must contain at least 6 characters!");
      return;
    }

    const exists = users.some(
      (u) => u.username === username
    );

    if (exists) {
      alert("Username already exists!");
      return;
    }

    const newUser = {
      username,
      email,
      password
    };

    const updatedUsers = [...users, newUser];

    setUsers(updatedUsers);
    localStorage.setItem(
      "users",
      JSON.stringify(updatedUsers)
    );

    alert("Registration successful!");
    navigate("/login");
  }

  return (
    <div className="form-container">
      <h2>Create Account</h2>

      <form onSubmit={handleRegister}>
        <input
          type="text"
          placeholder="Enter Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        {password && (
          <p>
            Password Strength:{" "}
            <strong className={strength.toLowerCase()}>
              {strength}
            </strong>
          </p>
        )}

        <button type="submit">Register</button>
      </form>
    </div>
  );
}

// Login Component
function Login({ users, setUser }) {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  function handleLogin(e) {
    e.preventDefault();

    const foundUser = users.find(
      (u) =>
        u.username === username &&
        u.password === password
    );

    if (foundUser) {
      setUser(foundUser);

      localStorage.setItem(
        "loggedInUser",
        JSON.stringify(foundUser)
      );

      alert("Login successful!");
      navigate("/dashboard");
    } else {
      alert("Invalid username or password!");
    }
  }

  return (
    <div className="form-container">
      <h2>Login</h2>

      <form onSubmit={handleLogin}>
        <input
          type="text"
          placeholder="Enter Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit">Login</button>
      </form>
    </div>
  );
}

// Dashboard Component
function Dashboard({ user }) {
  return (
    <div className="container">
      <h1>Dashboard</h1>
      <h2>Welcome, {user.username}!</h2>
      <p>You have successfully logged in.</p>
    </div>
  );
}

// Protected Route Component
function ProtectedRoute({ user, children }) {
  return user ? children : <Navigate to="/login" />;
}

// Main App Component
function App() {
  const [users, setUsers] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem("users")
      ) || [];
    } catch {
      return [];
    }
  });

  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem("loggedInUser")
      ) || null;
    } catch {
      return null;
    }
  });

  function logout() {
    setUser(null);
    localStorage.removeItem("loggedInUser");
    alert("Logged out successfully!");
  }

  return (
    <BrowserRouter>
      <Navbar user={user} logout={logout} />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route
          path="/register"
          element={
            <Register
              users={users}
              setUsers={setUsers}
            />
          }
        />

        <Route
          path="/login"
          element={
            <Login
              users={users}
              setUser={setUser}
            />
          }
        />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute user={user}>
              <Dashboard user={user} />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

// IMPORTANT: Default Export
export default App;
