import './App.css'
import students from './data/students'
import StudentCard from './components/StudentCard'
import StatBadge from './components/StatBadge'

function App() {
  const totalStudents = students.length

  const averageGpa =
    totalStudents > 0
      ? (students.reduce((sum, s) => sum + s.gpa, 0) / totalStudents).toFixed(2)
      : '0.00'

  const highestGpa =
    totalStudents > 0
      ? Math.max(...students.map((s) => s.gpa)).toFixed(2)
      : '0.00'

  return (
    <div className="app">
      <h1>Student Dashboard</h1>

      <section className="summary-bar">
        <StatBadge label="Total Students" value={totalStudents} />
        <StatBadge label="Average GPA" value={averageGpa} />
        <StatBadge label="Highest GPA" value={highestGpa} />
      </section>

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
