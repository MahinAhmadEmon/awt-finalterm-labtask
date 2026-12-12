import PropTypes from "prop-types"

export default function SortControls({ options, activeSort, onSortChange }) {
    return (
        <div className="sortControls">
            <span className="sortLabel">Sort by:</span>

            {
                options.map((option) => (
                    <button
                        key={option.value}
                        type="button"
                        className={activeSort === option.value ? "sortButton active" : "sortButton"}
                        aria-pressed={activeSort === option.value}
                        onClick={() => {
                            onSortChange(option.value)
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
    activeSort: PropTypes.string.isRequired,
    onSortChange: PropTypes.func.isRequired,
}