import { useEffect, useContext } from 'react'
import './App.css'
import StudentContext from "./context/StudentContext"   
import DashboardHeader from './components/DashboardHeader'
import StudentCard from './components/StudentCard'
import StatBadge from './components/StatBadge'
import LoadingSpinner from './components/LoadingSpinner'
import SearchBar from "./components/SearchBar"
import SortControls from "./components/SortControls"
import AddStudentForm from "./components/AddStudentForm"

const navLinks = [
  { label: 'Overview', href: '#overview' },
  { label: 'Students', href: '#students' },
]

const sortOptions = [
  { value: "default", label: "Default" },
  { value: "name", label: "Name (A–Z)" },
  { value: "gpa", label: "GPA (High → Low)" },
]

function App() {

  let {
    students,
    isLoading,
    searchQuery,
    favoriteIds,
    filteredStudents,
    sortedStudents,
  } = useContext(StudentContext)

  let displayedCount = filteredStudents.length

  useEffect(() => {
    if (isLoading) {
      document.title = "Dashboard — Loading..."
    } else {
      document.title = `Dashboard — ${displayedCount} ${displayedCount === 1 ? "Student" : "Students"}`
    }
  }, [displayedCount, isLoading])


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
        favoriteCount={favoriteIds.length}
      ></DashboardHeader>

      {isLoading ? (
        <LoadingSpinner message="Loading students..." />
      ) : (
        <>
          <section id="overview" className="summary-bar">
            <StatBadge label="Total Students" value={totalStudents} />
            <StatBadge label="Average GPA" value={averageGpa} />
            <StatBadge label="Highest GPA" value={highestGpa} />
          </section>

          <AddStudentForm></AddStudentForm>

          <div className="toolbar">
            <SearchBar placeholder="Search by name or major..."></SearchBar>
            <SortControls options={sortOptions}></SortControls>
          </div>

          {filteredStudents.length === 0 && (
            <p className="emptyMessage">No students match "{searchQuery}"</p>
          )}

          <section id="students" className="student-grid">
            {sortedStudents.map((student) => (
              <StudentCard
                key={student.id}
                name={student.name}
                id={student.id}
                avatar={student.avatar}
                gpa={student.gpa}
                major={student.major}
                courses={student.courses}
              ></StudentCard>
            ))}
          </section>
        </>
      )}
    </div>
  )
}

export default App
