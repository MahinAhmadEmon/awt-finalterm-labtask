import PropTypes from "prop-types"


export default function SearchBar({ query, onQueryChange, placeholder = "Search..." }) {
    return (
        <div className="searchBar">
            <label htmlFor="studentSearch">Search:</label>
            <input
                id="studentSearch"
                type="text"
                className="searchInput"
                value={query}
                placeholder={placeholder}
                onChange={(e) => {
                    onQueryChange(e.target.value)
                }}
            ></input>
        </div>
    )
}

SearchBar.propTypes = {
    query: PropTypes.string.isRequired,
    onQueryChange: PropTypes.func.isRequired,
    placeholder: PropTypes.string,
}