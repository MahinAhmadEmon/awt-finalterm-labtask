import PropTypes from 'prop-types'

function DashboardHeader({ title, tagline, navLinks, favoriteCount }) {
  return (
    <header className="dashboard-header">
      <div className="header-brand">
        <h1 className="header-title">{title}</h1>
        <p className="header-tagline">{tagline}</p>

        <span className="favoriteCount">♥ Favorites: {favoriteCount}</span>
      </div>

      <nav className="header-nav">
        <ul>
          {navLinks.map((link) => (
            <li key={link.label}>
              <a href={link.href}>{link.label}</a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}

DashboardHeader.propTypes = {
  title: PropTypes.string.isRequired,
  tagline: PropTypes.string.isRequired,
  navLinks: PropTypes.arrayOf(
    PropTypes.shape({
      label: PropTypes.string.isRequired,
      href: PropTypes.string.isRequired,
    })
  ).isRequired,
  favoriteCount: PropTypes.number.isRequired,   
}

export default DashboardHeader