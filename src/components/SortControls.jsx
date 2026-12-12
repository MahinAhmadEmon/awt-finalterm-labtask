import { useContext } from "react"
import PropTypes from "prop-types"
import StudentContext from "../context/StudentContext"


export default function SortControls({ options }) {

    let { sortBy, setSortBy } = useContext(StudentContext)

    return (
        <div className="sortControls">
            <span className="sortLabel">Sort by:</span>

            {
                options.map((option) => (
                    <button
                        key={option.value}
                        type="button"
                        className={sortBy === option.value ? "sortButton active" : "sortButton"}
                        aria-pressed={sortBy === option.value}
                        onClick={() => {
                            setSortBy(option.value)
                        }}
                    >
                        {option.label}
                    </button>
                ))
            }
        </div>
    )
}

SortControls.propTypes = {
    options: PropTypes.arrayOf(
        PropTypes.shape({
            value: PropTypes.string.isRequired,
            label: PropTypes.string.isRequired,
        })
    ).isRequired,
}