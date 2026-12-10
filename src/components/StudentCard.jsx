function StudentCard({ name, id, avatar, gpa, major }) {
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
      <p className="student-gpa">GPA: {gpa.toFixed(2)}</p>
    </div>
  )
}

export default StudentCard