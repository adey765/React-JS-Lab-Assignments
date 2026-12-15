
import { useState } from 'react';
import './App.css';

function App() {
  const [employees, setEmployees] = useState([
    {
      id: 1,
      name: 'Rahul Sharma',
      empId: 'EMP101',
      department: 'IT',
      gender: 'Male',
      phone: '9876543210',
      localAddress: 'Kolkata',
      permanentAddress: 'Howrah'
    },
    {
      id: 2,
      name: 'Priya Das',
      empId: 'EMP102',
      department: 'HR',
      gender: 'Female',
      phone: '9876543211',
      localAddress: 'Salt Lake',
      permanentAddress: 'Durgapur'
    }
  ]);

  const [form, setForm] = useState({
    name: '',
    empId: '',
    department: '',
    gender: '',
    phone: '',
    localAddress: '',
    permanentAddress: ''
  });

  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (editingId) {
      setEmployees(employees.map(emp =>
        emp.id === editingId ? { ...form, id: editingId } : emp
      ));
      setEditingId(null);
    } else {
      setEmployees([...employees, { ...form, id: Date.now() }]);
    }

    setForm({
      name: '',
      empId: '',
      department: '',
      gender: '',
      phone: '',
      localAddress: '',
      permanentAddress: ''
    });
  }

  function handleEdit(employee) {
    setForm({
      name: employee.name,
      empId: employee.empId,
      department: employee.department,
      gender: employee.gender,
      phone: employee.phone,
      localAddress: employee.localAddress,
      permanentAddress: employee.permanentAddress
    });
    setEditingId(employee.id);
  }

  function handleDelete(id) {
    setEmployees(employees.filter(emp => emp.id !== id));
  }

  const filteredEmployees = employees.filter(emp => {
    const matchesSearch =
      emp.name.toLowerCase().includes(search.toLowerCase()) ||
      emp.empId.toLowerCase().includes(search.toLowerCase());

    const matchesDepartment =
      filter === 'All' || emp.department === filter;

    return matchesSearch && matchesDepartment;
  });

  return (
    <div className="container">
      <header>
        <h1>Employee Directory</h1>
        <p>Employee Information Management System</p>
      </header>

      <h2>Total Employees: {employees.length}</h2>

      <form onSubmit={handleSubmit}>
        <h2>{editingId ? 'Edit Employee' : 'Add New Employee'}</h2>

        <input name="name" placeholder="Employee Name" value={form.name} onChange={handleChange} required />
        <input name="empId" placeholder="Employee ID" value={form.empId} onChange={handleChange} required />

        <select name="department" value={form.department} onChange={handleChange} required>
          <option value="">Select Department</option>
          <option value="IT">IT</option>
          <option value="HR">HR</option>
          <option value="Finance">Finance</option>
          <option value="Marketing">Marketing</option>
        </select>

        <select name="gender" value={form.gender} onChange={handleChange} required>
          <option value="">Select Gender</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
          <option value="Other">Other</option>
        </select>

        <input name="phone" placeholder="Phone Number" value={form.phone} onChange={handleChange} required />
        <input name="localAddress" placeholder="Local Address" value={form.localAddress} onChange={handleChange} required />
        <input name="permanentAddress" placeholder="Permanent Address" value={form.permanentAddress} onChange={handleChange} required />

        <button type="submit">
          {editingId ? 'Update Employee' : 'Add Employee'}
        </button>
      </form>

      <div className="controls">
        <input
          placeholder="Search by name or ID..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />

        <select value={filter} onChange={e => setFilter(e.target.value)}>
          <option value="All">All Departments</option>
          <option value="IT">IT</option>
          <option value="HR">HR</option>
          <option value="Finance">Finance</option>
          <option value="Marketing">Marketing</option>
        </select>
      </div>

      <div className="employee-list">
        {filteredEmployees.map(emp => (
          <div className="employee-card" key={emp.id}>
            <h3>{emp.name}</h3>
            <p>Employee ID: {emp.empId}</p>
            <p>Department: {emp.department}</p>
            <p>Gender: {emp.gender}</p>
            <p>Phone: {emp.phone}</p>
            <p>Local Address: {emp.localAddress}</p>
            <p>Permanent Address: {emp.permanentAddress}</p>

            <button onClick={() => handleEdit(emp)}>Edit</button>
            <button onClick={() => handleDelete(emp.id)}>Delete</button>
          </div>
        ))}

        {filteredEmployees.length === 0 && <p>No employees found.</p>}
      </div>
    </div>
  );
}

export default App;
