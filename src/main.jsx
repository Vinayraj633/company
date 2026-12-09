import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import { ContentProvider } from './data/ContentContext.jsx'
import './styles.css' // <-- This is crucial! It loads all your styling.

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ContentProvider><App /></ContentProvider>
  </React.StrictMode>,
)