import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Home from './pages/Home';
import About from './pages/About';
import FeaturesPage from './pages/FeaturesPage';
import Contact from './pages/Contact';
import AuthPage from './pages/AuthPage';
import MainDashboard from './pages/MainDashboard';
import { Toaster } from 'react-hot-toast';

function App() {
  return (
    <Router>
      <Toaster 
        position="top-right" 
        toastOptions={{ 
          duration: 1000,
          success: { duration: 1000 },
          error: { duration: 1000 },
          style: { 
            background: 'rgba(15,23,42,0.9)', 
            color: '#fff', 
            borderRadius: 12, 
            border: '1px solid var(--border)', 
            backdropFilter: 'blur(10px)' 
          } 
        }} 
      />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/features" element={<FeaturesPage />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<AuthPage defaultStep="login" />} />
        <Route path="/signup" element={<AuthPage defaultStep="signup" />} />
        <Route path="/dashboard" element={<MainDashboard />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
