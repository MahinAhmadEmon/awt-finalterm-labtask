import { useEffect, useState } from "react"
import PropTypes from "prop-types"
import ThemeContext from "./ThemeContext"


export default function ThemeProvider({ children }) {

    let [theme, setTheme] = useState("light")

    function toggleTheme() {
        setTheme((prev) => (prev === "light" ? "dark" : "light"))
    }
    useEffect(() => {
        document.documentElement.setAttribute("data-theme", theme)
    }, [theme])

    return (
        <ThemeContext.Provider value={{ theme, toggleTheme }}>
            {children}
        </ThemeContext.Provider>
    )
}

ThemeProvider.propTypes = {
    children: PropTypes.node.isRequired,
}