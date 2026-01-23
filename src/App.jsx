import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { HomePage, OpportunitiesPage } from './pages';

/**
 * YOA Aegis Intelligence - Main App
 * React Router setup for multi-page navigation
 */
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/opportunities" element={<OpportunitiesPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
