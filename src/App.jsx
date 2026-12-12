import { useState, useEffect } from 'react'
import './App.css'
import studentData from './data/students'
import DashboardHeader from './components/DashboardHeader'
import StudentCard from './components/StudentCard'
import StatBadge from './components/StatBadge'
import LoadingSpinner from './components/LoadingSpinner'
import SearchBar from "./components/SearchBar"
import SortControls from "./components/SortControls"   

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

  const [students, setStudents] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  let [searchQuery, setSearchQuery] = useState("")
  let [favoriteIds, setFavoriteIds] = useState([])
  let [sortBy, setSortBy] = useState("default")   


  useEffect(() => {
    const timerId = setTimeout(() => {
      setStudents(studentData)
      setIsLoading(false)
    }, 1500)

    return () => clearTimeout(timerId)
  }, [])

  function handleToggleFavorite(studentId, isNowFavorite) {
    if (isNowFavorite) {
      setFavoriteIds((prev) => [...prev, studentId])
    } else {
      setFavoriteIds((prev) => prev.filter((favId) => favId !== studentId))
    }
  }

  let normalizedQuery = searchQuery.trim().toLowerCase()

  let filteredStudents = students.filter((s) => {
    return (
      s.name.toLowerCase().includes(normalizedQuery) ||
      s.major.toLowerCase().includes(normalizedQuery)
    )
  })


  let displayedCount = filteredStudents.length

  useEffect(() => {
    if (isLoading) {
      document.title = "Dashboard — Loading..."
    } else {
      document.title = `Dashboard — ${displayedCount} ${displayedCount === 1 ? "Student" : "Students"}`
    }
  }, [displayedCount, isLoading])


  let sortedStudents = [...filteredStudents]

  if (sortBy === "name") {
    sortedStudents.sort((a, b) => a.name.localeCompare(b.name))
  } else if (sortBy === "gpa") {
    sortedStudents.sort((a, b) => b.gpa - a.gpa)
  }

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

          
          <div className="toolbar">
            <SearchBar
              query={searchQuery}
              onQueryChange={setSearchQuery}
              placeholder="Search by name or major..."
            ></SearchBar>

            <SortControls
              options={sortOptions}
              activeSort={sortBy}
              onSortChange={setSortBy}
            ></SortControls>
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
                isFavorite={favoriteIds.includes(student.id)}
                onToggleFavorite={handleToggleFavorite}
              ></StudentCard>
            ))}
          </section>
        </>
      )}
    </div>
  )
}

export default App
