import './App.css'
import students from './data/students'
import StudentCard from './components/StudentCard'

function App() {
  return (
    <div className="app">
      <h1>Student Dashboard</h1>

      <div className="student-grid">
        {students.map((student) => (
          <StudentCard
            key={student.id}
            name={student.name}
            id={student.id}
            avatar={student.avatar}
            gpa={student.gpa}
            major={student.major}
            courses={student.courses}
          />
        ))}
      </div>
    </div>
  )
}

export default App
