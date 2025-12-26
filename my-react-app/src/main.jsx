import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css' 

// Ensure 'root' exists in your index.html
const rootElement = document.getElementById('root');

if (!rootElement) {
  console.error("Failed to find the root element. Check index.html");
} else {
  ReactDOM.createRoot(rootElement).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>,
  )
}