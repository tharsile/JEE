import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import { ThemeProvider } from './context/ThemeContext' // 👈 ajoute ceci

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ThemeProvider>   {/* 👈 ajoute ceci */}
      <App />
    </ThemeProvider>
  </React.StrictMode>,
)