import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { startMotionWatch } from './device.js'

// Before the first render on purpose: the tier lands on <html> as an
// attribute, and CSS selectors that key off it have to be settled before
// anything has animated, or the page visibly changes its mind.
startMotionWatch()

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
