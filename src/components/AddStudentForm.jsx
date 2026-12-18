import StudentContext from "../context/StudentContext"
import { useContext, useEffect, useState } from "react"


const emptyForm = {
    name: "",
    id: "",
    major: "",
    gpa: "",
    courses: "",
}

export default function AddStudentForm() {

    let { students, addStudent } = useContext(StudentContext)

     let [formData, setFormData] = useState(emptyForm)
     let [errors, setErrors] = useState({})
     let [successMessage, setSuccessMessage] = useState("")

    useEffect(() => {
        if (successMessage === "") {
            return
        }

       let timerId = setTimeout(() => {
            setSuccessMessage("")
        }, 3000)

      return () => clearTimeout(timerId)
    }, [successMessage])

    function handleChange(e) {
        let { name, value } = e.target

        setFormData((prev) => ({ ...prev, [name]: value }))

        setErrors((prev) => ({ ...prev, [name]: "" }))
    }

    function validate() {
        let newErrors = {}

        if (formData.name.trim() === "") {
            newErrors.name = "Name is required"
        }
        if (formData.id.trim() === "") {
            newErrors.id = "Student ID is required"
        } else if (!/^\d+$/.test(formData.id.trim())) {
            newErrors.id = "Student ID must be numeric"
        } else if (students.some((s) => s.id === Number(formData.id))) {
            newErrors.id = "This Student ID already exists"
        }
        if (formData.major.trim() === "") {
            newErrors.major = "Major is required"
        }
        let gpa = Number(formData.gpa)
        if (formData.gpa.trim() === "") {
            newErrors.gpa = "GPA is required"
        } else if (isNaN(gpa) || gpa < 0 || gpa > 4) {
            newErrors.gpa = "GPA must be between 0 and 4.0"
        }

        return newErrors
    }

    function handleSubmit(e) {
        e.preventDefault()

        let newErrors = validate()
        setErrors(newErrors)
        if (Object.keys(newErrors).length > 0) {
            return
        }

        let newStudent = {
            id: Number(formData.id),
            name: formData.name.trim(),
            avatar: `https://api.dicebear.com/9.x/initials/svg?seed=${encodeURIComponent(formData.name.trim())}`,
            gpa: Number(formData.gpa),
            major: formData.major.trim(),
            courses: formData.courses
                .split(",")
                .map((c) => c.trim())
                .filter((c) => c !== ""),
        }
                addStudent(newStudent)

        setFormData(emptyForm)
        setErrors({})

        setSuccessMessage(`${newStudent.name} was added successfully!`)
    }

    return (
        <section id="addStudent" className="addStudentForm">
            <h2>Add New Student</h2>

                        {successMessage && (
                <p className="successNotification" role="status">{successMessage}</p>
            )}

            <form onSubmit={handleSubmit} noValidate>

                <div className="formField">
                    <label htmlFor="name">Full Name</label>
                    <input
                        id="name"
                        name="name"
                        type="text"
                        value={formData.name}
                        onChange={handleChange}
                        className={errors.name ? "formInput inputError" : "formInput"}
                    ></input>
                    {errors.name && <p className="errorText">{errors.name}</p>}
                </div>

                <div className="formField">
                    <label htmlFor="id">Student ID</label>
                    <input
                        id="id"
                        name="id"
                        type="text"
                        value={formData.id}
                        onChange={handleChange}
                        className={errors.id ? "formInput inputError" : "formInput"}
                    ></input>
                    {errors.id && <p className="errorText">{errors.id}</p>}
                </div>

                <div className="formField">
                    <label htmlFor="major">Major</label>
                    <input
                        id="major"
                        name="major"
                        type="text"
                        value={formData.major}
                        onChange={handleChange}
                        className={errors.major ? "formInput inputError" : "formInput"}
                    ></input>
                    {errors.major && <p className="errorText">{errors.major}</p>}
                </div>

                <div className="formField">
                    <label htmlFor="gpa">GPA</label>
                    <input
                        id="gpa"
                        name="gpa"
                        type="text"
                        value={formData.gpa}
                        onChange={handleChange}
                        className={errors.gpa ? "formInput inputError" : "formInput"}
                    ></input>
                    {errors.gpa && <p className="errorText">{errors.gpa}</p>}
                </div>

                <div className="formField">
                    <label htmlFor="courses">Courses (comma-separated)</label>
                    <input
                        id="courses"
                        name="courses"
                        type="text"
                        value={formData.courses}
                        onChange={handleChange}
                        placeholder="Web Technologies, Algorithms"
                        className="formInput"
                    ></input>
                </div>

                <button type="submit" className="submitButton">Add Student</button>
            </form>
        </section>
    )
}