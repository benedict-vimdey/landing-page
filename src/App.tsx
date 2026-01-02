import Header from './components/Header'
import './landing.css'
import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import Course from './pages/Course'
import Pricing from './pages/Pricing'
import Contact from './pages/Contact'

function App() {
  return (
    <div className="body-landing">
      <div className="lp-page">
        <div className="lp-card">
          <BrowserRouter>
            <Header />
            <main>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/course" element={<Course />} />
                <Route path="/pricing" element={<Pricing />} />
                <Route path="/contact" element={<Contact />} />
                {/* fallback to home */}
                <Route path="*" element={<Home />} />
              </Routes>
            </main>
          </BrowserRouter>
        </div>
      </div>
    </div>
  )
}

export default App
