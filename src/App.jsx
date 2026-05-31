import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import AllProjects from './pages/AllProjects'
import ScrollToTop from './components/ScrollToTop'
import { useSiteMotion } from './lib/motion'
import './App.css'

function App() {
  useSiteMotion()

  return (
    <Router>
      <ScrollToTop />
      <div className="scroll-sentinel" aria-hidden="true" />
      <div className="grain" aria-hidden="true" />
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<AllProjects />} />
        </Routes>
      </main>
      <Footer />
    </Router>
  )
}

export default App
