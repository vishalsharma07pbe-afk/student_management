import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import ThemeProvider from './providers/ThemeProvider.jsx'
import LoginProvider from './providers/LoginProvider.jsx'
import StudentProvider from './providers/StudentProvider.jsx'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter> 
    <ThemeProvider>
      <LoginProvider>
        <StudentProvider>
          <App />
        </StudentProvider>
      </LoginProvider>
    </ThemeProvider>
    </BrowserRouter>
  </StrictMode>,
)
