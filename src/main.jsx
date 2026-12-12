import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import ThemeProvider from "./context/ThemeProvider"
import StudentProvider from "./context/StudentProvider" 

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeProvider>
      <StudentProvider>
        <App></App>
      </StudentProvider>
    </ThemeProvider>
  </StrictMode>,
)
