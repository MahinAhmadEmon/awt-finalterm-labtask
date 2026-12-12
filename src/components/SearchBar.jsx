import { useContext } from "react"
import PropTypes from "prop-types"
import StudentContext from "../context/StudentContext"

export default function SearchBar({ placeholder = "Search..." }) {

    let { searchQuery, setSearchQuery } = useContext(StudentContext)

    return (
        <div className="searchBar">
            <label htmlFor="studentSearch">Search:</label>
            <input
                id="studentSearch"
                type="text"
                className="searchInput"
                value={searchQuery}
                placeholder={placeholder}
                onChange={(e) => {
                    setSearchQuery(e.target.value)
                }}
            ></input>
        </div>
    )
}

SearchBar.propTypes = {
    placeholder: PropTypes.string,
}