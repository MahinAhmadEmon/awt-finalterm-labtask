import { useEffect, useState } from "react"
import PropTypes from "prop-types"
import StudentContext from "./StudentContext"
import studentData from "../data/students"


export default function StudentProvider({ children }) {

    let [students, setStudents] = useState([])
    let [isLoading, setIsLoading] = useState(true)
    let [searchQuery, setSearchQuery] = useState("")
    let [sortBy, setSortBy] = useState("default")
    let [favoriteIds, setFavoriteIds] = useState([])

    useEffect(() => {
        let timerId = setTimeout(() => {
                        let savedStudents = localStorage.getItem("students")

            if (savedStudents) {
                setStudents(JSON.parse(savedStudents))
            } else {
                setStudents(studentData)
            }

            setIsLoading(false)
        }, 1500)

        return () => clearTimeout(timerId)
    }, [])

        useEffect(() => {
        if (isLoading) {
            return
        }

        localStorage.setItem("students", JSON.stringify(students))
    }, [students, isLoading])

    function toggleFavorite(studentId) {
        setFavoriteIds((prev) =>
            prev.includes(studentId)
                ? prev.filter((favId) => favId !== studentId)
                : [...prev, studentId]
        )
    }

    function addStudent(newStudent) {
        setStudents((prev) => [...prev, newStudent])
    }

    function removeStudent(studentId) {
        setStudents((prev) => prev.filter((s) => s.id !== studentId))
        setFavoriteIds((prev) => prev.filter((favId) => favId !== studentId))
    }

    let normalizedQuery = searchQuery.trim().toLowerCase()

    let filteredStudents = students.filter((s) => {
        return (
            s.name.toLowerCase().includes(normalizedQuery) ||
            s.major.toLowerCase().includes(normalizedQuery)
        )
    })

    let sortedStudents = [...filteredStudents]

    if (sortBy === "name") {
        sortedStudents.sort((a, b) => a.name.localeCompare(b.name))
    } else if (sortBy === "gpa") {
        sortedStudents.sort((a, b) => b.gpa - a.gpa)
    }

    let value = {
        students,
        isLoading,
        searchQuery,
        setSearchQuery,
        sortBy,
        setSortBy,
        favoriteIds,
        toggleFavorite,
        filteredStudents,
        sortedStudents,
        toggleFavorite,
        addStudent,
        filteredStudents,
        addStudent,
        removeStudent,
    }

    return (
        <StudentContext.Provider value={value}>
            {children}
        </StudentContext.Provider>
    )
}

StudentProvider.propTypes = {
    children: PropTypes.node.isRequired,
}