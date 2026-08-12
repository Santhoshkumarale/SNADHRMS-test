import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/layout/Layout'
import Home from './pages/Home'
import About from './pages/About'
import Modules from './pages/Modules'
import ModuleDetailPage from './pages/ModuleDetailPage'
import Features from './pages/Features'
import Benefits from './pages/Benefits'
import Contact from './pages/Contact'
import RequestDemo from './pages/RequestDemo'
import MobileApp from './pages/MobileApp'

const routerBasename = import.meta.env.BASE_URL.replace(/\/$/, '')

export default function App() {
  return (
    <BrowserRouter basename={routerBasename || undefined}>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/modules" element={<Modules />} />
          <Route path="/modules/:moduleId" element={<ModuleDetailPage />} />
          <Route path="/features" element={<Features />} />
          <Route path="/benefits" element={<Benefits />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/request-demo" element={<RequestDemo />} />
          <Route path="/mobile-app" element={<MobileApp />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
