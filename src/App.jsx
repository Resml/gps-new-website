import React, { useState, useEffect } from 'react';
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import ChatWidget from './components/ChatWidget';
import Home from './pages/Home';
import About from './pages/About';
import Capabilities from './pages/Capabilities';
import Products from './pages/Products';
import Services from './pages/Services';
import Contact from './pages/Contact';

function App() {
  const navigate = useNavigate();
  const location = useLocation();
  const [selectedSpindle, setSelectedSpindle] = useState(null);

  // Derive currentPage from location for the Header active state
  const currentPage = location.pathname === '/' ? 'home' : location.pathname.substring(1);

  const handleNavigate = (page, spindle = null) => {
    if (spindle) {
      setSelectedSpindle(spindle);
    }
    if (page === 'home') {
      navigate('/');
    } else {
      navigate(`/${page}`);
    }
  };

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [location.pathname]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', paddingTop: '80px' }}>
      <Header currentPage={currentPage} onNavigate={handleNavigate} />
      <main style={{ flexGrow: 1 }}>
        <Routes>
          <Route path="/" element={<Home onNavigate={handleNavigate} />} />
          <Route path="/about" element={<About onNavigate={handleNavigate} />} />
          <Route path="/capabilities" element={<Capabilities onNavigate={handleNavigate} />} />
          <Route path="/products" element={<Products onNavigate={handleNavigate} />} />
          <Route path="/services" element={<Services onNavigate={handleNavigate} />} />
          <Route path="/contact" element={<Contact selectedSpindle={selectedSpindle} setSelectedSpindle={setSelectedSpindle} onNavigate={handleNavigate} />} />
        </Routes>
      </main>
      <Footer onNavigate={handleNavigate} />
      <ChatWidget onNavigate={handleNavigate} />
    </div>
  );
}

export default App;
