import './index.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { HomePage, YOAProposalPage, CaseStudiesPage } from './pages'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/yoa-proposal" element={<YOAProposalPage />} />
        <Route path="/case-studies" element={<CaseStudiesPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
