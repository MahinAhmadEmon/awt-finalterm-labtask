import PropTypes from 'prop-types'
import CourseTag from './CourseTag'
import StatBadge from './StatBadge'
import { getCourseColor } from '../data/courseColors'

function StudentCard({ name, id, avatar, gpa, major, courses }) {
  return (
    <div className="student-card">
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