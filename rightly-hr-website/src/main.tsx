import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { publicUrl } from './utils/publicUrl'
import './index.css'
import App from './App'

const root = document.documentElement
root.style.setProperty('--cursor-default', `url('${publicUrl('/cursor/cursor-default.svg')}') 6 12, auto`)
root.style.setProperty('--cursor-pointer', `url('${publicUrl('/cursor/cursor-pointer.svg')}') 6 12, pointer`)

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
