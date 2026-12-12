import PropTypes from 'prop-types'
import { useContext } from "react"                  
import ThemeContext from "../context/ThemeContext"   

function DashboardHeader({ title, tagline, navLinks, favoriteCount }) {
  let { theme, toggleTheme } = useContext(ThemeContext)

  return (
    <header className="dashboard-header">
      <div className="header-brand">
        <h1 className="header-title">{title}</h1>
        <p className="header-tagline">{tagline}</p>

        <span className="favoriteCount">♥ Favorites: {favoriteCount}</span>
      </div>

      <div className="headerActions">
        <nav className="header-nav">
          <ul>
            {navLinks.map((link) => (
              <li key={link.label}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <button
          type="button"
          className="themeToggle"
          onClick={toggleTheme}
          aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
        >
          {theme === "light" ? " Dark" : " Light"}
        </button>
      </div>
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