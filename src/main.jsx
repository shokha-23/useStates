import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Home from './assets/home'
import InputComp from './assets/input'
import Colorcomp from './assets/color'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Home/>
    <InputComp/>
    <Colorcomp/>
  </StrictMode>,
)
