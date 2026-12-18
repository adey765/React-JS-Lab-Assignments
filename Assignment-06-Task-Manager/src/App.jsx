
import { useState, useEffect } from 'react';
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useNavigate,
  useParams,
  Navigate
} from 'react-router-dom';
import './App.css';

// Protected Route
function ProtectedRoute({ isLoggedIn, children }) {
  return isLoggedIn ? children : <Navigate to="/login" replace />;
}

// Login Component
function Login({ setIsLoggedIn }) {
  const navigate = useNavigate();

  function handleLogin(e) {
    e.preventDefault();
    setIsLoggedIn(true);
    localStorage.setItem('isLoggedIn', 'true');
    navigate('/protected');
  }

  return (
    <div className="page">
      <h1>Login</h1>

      <form className="task-form" onSubmit={handleLogin}>
        <label>Username</label>
        <input type="text" required placeholder="Enter username" />

        <label>Password</label>
        <input type="password" required placeholder="Enter password" />

        <button type="submit">Login</button>
      </form>

      <p>Demo login: Enter any username and password.</p>
    </div>
  );
}

// Protected Dashboard
function ProtectedDashboard({ logout }) {
  return (
    <div className="page">
      <h1>Protected Dashboard</h1>
      <p>You are successfully logged in!</p>
      <button onClick={logout}>Logout</button>
    </div>
  );
}

// Navbar
function Navbar({ isLoggedIn, logout }) {
  return (
    <nav>
      <h2>Task Manager</h2>

      <div>
        <Link to="/">Dashboard</Link>
        <Link to="/tasks">Tasks</Link>
        <Link to="/add-task">Add Task</Link>
        <Link to="/completed">Completed</Link>

        {isLoggedIn ? (
          <>
            <Link to="/protected">Protected</Link>
            <button onClick={logout}>Logout</button>
          </>
        ) : (
          <Link to="/login">Login</Link>
        )}
      </div>
    </nav>
  );
}

// Dashboard
function Dashboard({ tasks }) {
  return (
    <div className="page">
      <h1>Dashboard</h1>

      <div className="stats">
        <div>Total Tasks: {tasks.length}</div>
        <div>
          Pending: {tasks.filter(t => t.status !== 'Closed').length}
        </div>
        <div>
          Completed: {tasks.filter(t => t.status === 'Closed').length}
        </div>
      </div>

      <p>Welcome to your Task Manager!</p>
    </div>
  );
}

// Add Task
function AddTask({ addTask }) {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: '',
    description: '',
    priority: 'Medium',
    category: 'Academic',
    dueDate: '2026-08-28',
    status: 'Raised'
  });

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();

    addTask({
      ...form,
      id: Date.now(),
      raisedDate: new Date().toLocaleString()
    });

    navigate('/tasks');
  }

  return (
    <div className="page">
      <h1>Add New Task</h1>

      <form className="task-form" onSubmit={handleSubmit}>
        <label>Task Title</label>
        <input name="title" value={form.title} onChange={handleChange} required />

        <label>Description</label>
        <textarea name="description" value={form.description} onChange={handleChange} required />

        <label>Priority</label>
        <select name="priority" value={form.priority} onChange={handleChange}>
          <option>High</option>
          <option>Medium</option>
          <option>Low</option>
        </select>

        <label>Category</label>
        <select name="category" value={form.category} onChange={handleChange}>
          <option>Academic</option>
          <option>Personal</option>
        </select>

        <label>Due Date</label>
        <input type="date" name="dueDate" value={form.dueDate} onChange={handleChange} />

        <label>Status</label>
        <select name="status" value={form.status} onChange={handleChange}>
          <option>Raised</option>
          <option>Pending</option>
          <option>Closed</option>
        </select>

        <button type="submit">Create Task</button>
      </form>
    </div>
  );
}

// Edit Task
function EditTask({ tasks, editTask }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const task = tasks.find(t => t.id === Number(id));
  const [form, setForm] = useState(() => task ? { ...task } : null);

  if (!task || !form) {
    return (
      <div className="page">
        <h1>Task not found</h1>
        <Link to="/tasks">Back to Tasks</Link>
      </div>
    );
  }

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    editTask(Number(id), form);
    navigate('/tasks');
  }

  return (
    <div className="page">
      <h1>Edit Task</h1>

      <form className="task-form" onSubmit={handleSubmit}>
        <label>Task Title</label>
        <input name="title" value={form.title} onChange={handleChange} required />

        <label>Description</label>
        <textarea name="description" value={form.description} onChange={handleChange} required />

        <label>Priority</label>
        <select name="priority" value={form.priority} onChange={handleChange}>
          <option>High</option>
          <option>Medium</option>
          <option>Low</option>
        </select>

        <label>Category</label>
        <select name="category" value={form.category} onChange={handleChange}>
          <option>Academic</option>
          <option>Personal</option>
        </select>

        <label>Due Date</label>
        <input type="date" name="dueDate" value={form.dueDate} onChange={handleChange} />

        <label>Status</label>
        <select name="status" value={form.status} onChange={handleChange}>
          <option>Raised</option>
          <option>Pending</option>
          <option>Closed</option>
        </select>

        <button type="submit">Save Changes</button>
      </form>
    </div>
  );
}

// Tasks List
function Tasks({ tasks, deleteTask, updateStatus }) {
  return (
    <div className="page">
      <h1>All Tasks</h1>

      {tasks.length === 0 ? (
        <p>No tasks available.</p>
      ) : (
        tasks.map(task => (
          <div className="task-card" key={task.id}>
            <h3>{task.title}</h3>
            <p>{task.description}</p>
            <p>Priority: {task.priority} | Category: {task.category}</p>
            <p>Due: {task.dueDate} | Status: {task.status}</p>

            <div className="task-actions">
              <Link to={`/tasks/${task.id}`}>View Details</Link>
              <Link to={`/edit-task/${task.id}`}>Edit Task</Link>

              <select
                value={task.status}
                onChange={e => updateStatus(task.id, e.target.value)}
              >
                <option>Raised</option>
                <option>Pending</option>
                <option>Closed</option>
              </select>

              <button
                className="delete-btn"
                onClick={() => deleteTask(task.id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

// Completed Tasks
function CompletedTasks({ tasks }) {
  const completed = tasks.filter(task => task.status === 'Closed');

  return (
    <div className="page">
      <h1>Completed Tasks</h1>

      {completed.length === 0 ? (
        <p>No completed tasks yet.</p>
      ) : (
        completed.map(task => (
          <div className="task-card" key={task.id}>
            <h3>{task.title}</h3>
            <p>Status: {task.status}</p>
          </div>
        ))
      )}
    </div>
  );
}

// Task Details
function TaskDetails({ tasks }) {
  const { id } = useParams();
  const task = tasks.find(t => t.id === Number(id));

  if (!task) {
    return <div className="page"><h1>Task not found</h1></div>;
  }

  return (
    <div className="page">
      <h1>{task.title}</h1>
      <p>Description: {task.description}</p>
      <p>Priority: {task.priority}</p>
      <p>Category: {task.category}</p>
      <p>Raised: {task.raisedDate}</p>
      <p>Due Date: {task.dueDate}</p>
      <p>Status: {task.status}</p>
    </div>
  );
}

// Main App
function App() {
  const [tasks, setTasks] = useState(() => {
    try {
      const savedTasks = localStorage.getItem('tasks');
      return savedTasks ? JSON.parse(savedTasks) : [];
    } catch {
      return [];
    }
  });

  const [isLoggedIn, setIsLoggedIn] = useState(
    () => localStorage.getItem('isLoggedIn') === 'true'
  );

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  function logout() {
    setIsLoggedIn(false);
    localStorage.removeItem('isLoggedIn');
  }

  function addTask(task) {
    setTasks(prev => [...prev, task]);
  }

  function deleteTask(id) {
    setTasks(prev => prev.filter(task => task.id !== id));
  }

  function updateStatus(id, status) {
    setTasks(prev =>
      prev.map(task =>
        task.id === id ? { ...task, status } : task
      )
    );
  }

  function editTask(id, updatedTask) {
    setTasks(prev =>
      prev.map(task =>
        task.id === id ? { ...updatedTask, id } : task
      )
    );
  }

  return (
    <BrowserRouter>
      <Navbar isLoggedIn={isLoggedIn} logout={logout} />

      <Routes>
        <Route path="/" element={<Dashboard tasks={tasks} />} />

        <Route
          path="/tasks"
          element={
            <Tasks
              tasks={tasks}
              deleteTask={deleteTask}
              updateStatus={updateStatus}
            />
          }
        />

        <Route path="/add-task" element={<AddTask addTask={addTask} />} />

        <Route path="/completed" element={<CompletedTasks tasks={tasks} />} />

        <Route path="/tasks/:id" element={<TaskDetails tasks={tasks} />} />

        <Route
          path="/edit-task/:id"
          element={<EditTask tasks={tasks} editTask={editTask} />}
        />

        <Route
          path="/login"
          element={<Login setIsLoggedIn={setIsLoggedIn} />}
        />

        <Route
          path="/protected"
          element={
            <ProtectedRoute isLoggedIn={isLoggedIn}>
              <ProtectedDashboard logout={logout} />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
