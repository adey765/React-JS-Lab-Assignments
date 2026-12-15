
import './App.css';

function Header() {
  return (
    <header>
      <h1>Student Management Portal</h1>
      <p>Student Information System</p>
    </header>
  );
}

function StudentCard(props) {
  return (
    <div className="student-card">
      <img src={props.photo} alt={props.name} />
      <h2>{props.name}</h2>
      <p>Roll No: {props.roll}</p>
      <p>Department: {props.department}</p>
      <p>Semester: {props.semester}</p>
      <p>CGPA: {props.cgpa}</p>
    </div>
  );
}

function StudentList() {
  const students = [
    {
      name: 'Ankita Dey',
      roll: '2656',
      department: 'BCA',
      semester: 'VII',
      cgpa: 8.73,
      photo: 'https://i.pravatar.cc/150?img=47'
    },
    {
      name: 'Rahul Sharma',
      roll: '1023',
      department: 'BCA',
      semester: 'VII',
      cgpa: 8.2,
      photo: 'https://i.pravatar.cc/150?img=12'
    },
    {
      name: 'Priya Das',
      roll: '1045',
      department: 'BCA',
      semester: 'VII',
      cgpa: 9.1,
      photo: 'https://i.pravatar.cc/150?img=44'
    }
  ];

  const sortedStudents = [...students].sort(
    (a, b) => b.cgpa - a.cgpa
  );

  return (
    <div className="student-list">
      {sortedStudents.map((student) => (
        <StudentCard
          key={student.roll}
          name={student.name}
          roll={student.roll}
          department={student.department}
          semester={student.semester}
          cgpa={student.cgpa}
          photo={student.photo}
        />
      ))}
    </div>
  );
}

function Footer() {
  return (
    <footer>
      <p>© 2026 Student Management Portal</p>
    </footer>
  );
}

function App() {
  return (
    <div>
      <Header />
      <StudentList />
      <Footer />
    </div>
  );
}

export default App;
