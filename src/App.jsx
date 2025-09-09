import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Header from '../Components/Header.jsx'
import Main from '../Components/Main.jsx'
createRoot(document.getElementById('root')).render(
  <StrictMode>
      <Header/>
      <Main/>
  </StrictMode>,
)
