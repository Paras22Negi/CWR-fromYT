import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import Body from './Components/body.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    <Body />
  </StrictMode>,
)
