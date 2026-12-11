import { useState, useEffect } from 'react'
import './App.css'
import studentData from './data/students'
import DashboardHeader from './components/DashboardHeader'
import StudentCard from './components/StudentCard'
import StatBadge from './components/StatBadge'
import LoadingSpinner from './components/LoadingSpinner'
import SearchBar from "./components/SearchBar"   // NEW (Task 2)

const navLinks = [
  { label: 'Overview', href: '#overview' },
  { label: 'Students', href: '#students' },
]

function App() {

  const [students, setStudents] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  let [searchQuery, setSearchQuery] = useState("")   // NEW (Task 2)


  useEffect(() => {
    const timerId = setTimeout(() => {
      setStudents(studentData)
      setIsLoading(false)
    }, 1500)


    return () => clearTimeout(timerId)
  }, [])


  let normalizedQuery = searchQuery.trim().toLowerCase()

  let filteredStudents = students.filter((s) => {
    return (
      s.name.toLowerCase().includes(normalizedQuery) ||
      s.major.toLowerCase().includes(normalizedQuery)
    )
  })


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
      <DashboardHeader
        title="Student Dashboard"
        tagline="Track students, courses and academic performance at a glance"
        navLinks={navLinks}
      />

      {isLoading ? (
        <LoadingSpinner message="Loading students..." />
      ) : (
        <>
          <section id="overview" className="summary-bar">
            <StatBadge label="Total Students" value={totalStudents} />
            <StatBadge label="Average GPA" value={averageGpa} />
            <StatBadge label="Highest GPA" value={highestGpa} />
          </section>

          {/* NEW (Task 2): search bar */}
          <SearchBar
            query={searchQuery}
            onQueryChange={setSearchQuery}
            placeholder="Search by name or major..."
          ></SearchBar>

          {/* NEW (Task 2): message when nothing matches */}
          {filteredStudents.length === 0 && (
            <p className="emptyMessage">No students match "{searchQuery}"</p>
          )}

          <section id="students" className="student-grid">
            {filteredStudents.map((student) => (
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
          </section>
        </>
      )}
    </div>
  )
}

export default App
