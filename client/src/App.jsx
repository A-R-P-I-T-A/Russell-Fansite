import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Landing } from './pages/Landing';
import { Dashboard } from './pages/Dashboard';
import { GeorgePhotobomb } from './components/GeorgePhotobomb';

function App() {
  return (
    <Router>
      <GeorgePhotobomb />
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/paddock" element={<Dashboard />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
