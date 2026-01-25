import './index.css'
import { useEffect } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { HomePage, YOAProposalPage, CaseStudiesPage } from './pages'

// Scroll to top on route change
function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return null
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/yoa-proposal" element={<YOAProposalPage />} />
        <Route path="/case-studies" element={<CaseStudiesPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
