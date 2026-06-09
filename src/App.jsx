import { useState } from "react";
import "./App.css";

function App() {
  const [student, setStudent] = useState({
    name: "",
    roll: "",
    course: "",
  });

  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");

  const handleChange = (e) => {
    setStudent({
      ...student,
      [e.target.name]: e.target.value,
    });
  };

  const addStudent = (e) => {
    e.preventDefault();

    if (
      !student.name.trim() ||
      !student.roll.trim() ||
      !student.course.trim()
    ) {
      alert("Please fill all fields");
      return;
    }

    setStudents([
      ...students,
      {
        id: Date.now(),
        ...student,
      },
    ]);

    setStudent({
      name: "",
      roll: "",
      course: "",
    });
  };

  const deleteStudent = (id) => {
    setStudents(
      students.filter(
        (item) => item.id !== id
      )
    );
  };

  const filteredStudents =
    students.filter((item) =>
      item.name
        .toLowerCase()
        .includes(search.toLowerCase())
    );

  return (
    <div className="container">

      <div className="dashboard">

        <div className="header">
          <h1>🎓 StudentHub Pro</h1>

          <p>
            MCA Student Management Dashboard
          </p>
        </div>

        <div className="stats-card">
          <h2>
            Total Students: {students.length}
          </h2>
        </div>

        <form onSubmit={addStudent}>

          <input
            type="text"
            name="name"
            placeholder="Student Name"
            value={student.name}
            onChange={handleChange}
          />

          <input
            type="text"
            name="roll"
            placeholder="Roll Number"
            value={student.roll}
            onChange={handleChange}
          />

          <input
            type="text"
            name="course"
            placeholder="Course"
            value={student.course}
            onChange={handleChange}
          />

          <button type="submit">
            Add Student
          </button>

        </form>

        <input
          className="search-box"
          type="text"
          placeholder="🔍 Search Student..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
        />

        <div className="student-grid">

          {filteredStudents.length === 0 ? (
            <div className="empty-card">
              No Students Found
            </div>
          ) : (
            filteredStudents.map((item) => (
              <div
                className="student-card"
                key={item.id}
              >
                <div className="avatar">
                  👨‍🎓
                </div>

                <h3>{item.name}</h3>

                <p>
                  <strong>Roll:</strong>
                  {item.roll}
                </p>

                <p>
                  <strong>Course:</strong>
                  {item.course}
                </p>

                <button
                  className="delete-btn"
                  onClick={() =>
                    deleteStudent(item.id)
                  }
                >
                  Delete
                </button>

              </div>
            ))
          )}

        </div>

      </div>

    </div>
  );
}

export default App;