import PropTypes from 'prop-types'
import { useContext } from "react"                      
import StudentContext from "../context/StudentContext"   
import CourseTag from './CourseTag'
import StatBadge from './StatBadge'
import { getCourseColor } from '../data/courseColors'

function StudentCard({ name, id, avatar, gpa, major, courses }) {
    let { favoriteIds, toggleFavorite, removeStudent } = useContext(StudentContext)
  let favorite = favoriteIds.includes(id)
  

  return (
    <div className="student-card">
      <button
        className={favorite ? "favoriteButton isFavorite" : "favoriteButton"}
        onClick={() => {
          toggleFavorite(id)
        }}
        aria-pressed={favorite}
        aria-label={favorite ? `Remove ${name} from favorites` : `Add ${name} to favorites`}
      >
        {favorite ? "♥" : "♡"}
      </button>

      <img
        className="student-avatar"
        src={avatar}
        alt={`${name}'s avatar`}
        width="80"
        height="80"
      />
      <h3 className="student-name">{name}</h3>
      <p className="student-id">ID: {id}</p>
      <p className="student-major">{major}</p>

      <div className="stat-row">
        <StatBadge label="GPA" value={gpa.toFixed(2)} />
        <StatBadge label="Courses" value={courses.length} />
      </div>

      <div className="course-list">
        {courses.map((course) => (
          <CourseTag
            key={course}
            courseName={course}
            color={getCourseColor(course)}
          />
        ))}
      </div>
      <button
        type="button"
        className="removeButton"
        onClick={() => {
          removeStudent(id)
        }}
      >
        Remove Student
      </button>
    </div>
  )
}

StudentCard.propTypes = {
  name: PropTypes.string.isRequired,
  id: PropTypes.number.isRequired,
  avatar: PropTypes.string.isRequired,
  gpa: PropTypes.number.isRequired,
  major: PropTypes.string.isRequired,
  courses: PropTypes.arrayOf(PropTypes.string).isRequired,
}

export default StudentCard