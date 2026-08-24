import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import LocaleGuard from './components/LocaleGuard'
import { LanguageProvider } from './i18n/LanguageProvider'
import About from './pages/About'
import Blog from './pages/Blog'
import BlogDetails from './pages/BlogDetails'
import Contact from './pages/Contact'
import Home from './pages/Home'
import NotFound from './pages/NotFound'
import Services from './pages/Services'

function appPages() {
  return (
    <>
      <Route index element={<Home />} />
      <Route path="home" element={<Home />} />
      <Route path="about" element={<About />} />
      <Route path="services" element={<Services />} />
      <Route path="blog" element={<Blog />} />
      <Route path="blog/:slug" element={<BlogDetails />} />
      <Route path="contact" element={<Contact />} />
      <Route path="*" element={<NotFound />} />
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <LanguageProvider>
        <Routes>
          <Route element={<Layout />}>
            {appPages()}
            <Route path=":lang" element={<LocaleGuard />}>
              {appPages()}
            </Route>
          </Route>
        </Routes>
      </LanguageProvider>
    </BrowserRouter>
  )
}
