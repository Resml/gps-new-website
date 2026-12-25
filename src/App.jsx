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
import CardScanPage from './pages/CardScanPage';

function App() {
  const navigate = useNavigate();
  const location = useLocation();
  const [selectedSpindle, setSelectedSpindle] = useState(null);

  // Derive currentPage from location for the Header active state
  const cleanPath = location.pathname.replace(/\/+$/, '');
  const currentPage = cleanPath === '' ? 'home' : cleanPath.substring(1);
  const isCardRoute = currentPage === 'card' || currentPage.startsWith('card/');

  const handleNavigate = (page, spindle = null) => {
    if (spindle) {
      setSelectedSpindle(spindle);
    }
    if (page === 'home') {
      navigate('/');
    } else if (page.startsWith('/')) {
      navigate(page);
    } else {
      navigate(`/${page}`);
    }
  };

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [location.pathname]);

  if (isCardRoute) {
    return (
      <main style={{ minHeight: '100vh' }}>
        <Routes>
          <Route path="/card" element={<CardScanPage onNavigate={handleNavigate} />} />
          <Route path="/card/*" element={<CardScanPage onNavigate={handleNavigate} />} />
        </Routes>
      </main>
    );
  }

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
          <Route path="/card" element={<CardScanPage onNavigate={handleNavigate} />} />
          <Route path="/card/*" element={<CardScanPage onNavigate={handleNavigate} />} />
        </Routes>
      </main>
      <Footer onNavigate={handleNavigate} />
      <ChatWidget onNavigate={handleNavigate} />
    </div>
  );
}

export default App;
