import PropTypes from 'prop-types'

function LoadingSpinner({ message = 'Loading...' }) {
  return (
    <div className="loading-spinner" role="status" aria-live="polite">
      <div className="spinner" />
      <p>{message}</p>
    </div>
  )
}

LoadingSpinner.propTypes = {
  message: PropTypes.string,
}

export default LoadingSpinner