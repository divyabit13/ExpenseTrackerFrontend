import { StrictMode } from 'react'
import {BrowserRouter , Routes ,Route ,Link} from 'react-router-dom'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import ExpenseContainer from './Component/ExpenseContainer.jsx'


createRoot(document.getElementById('root')).render(
  <>
  <App/>
  </>
)
