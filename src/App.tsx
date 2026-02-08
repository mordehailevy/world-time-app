import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import CityDetails from './pages/CityDetails';
import About from './pages/About';
import './App.css';

function App() {
  const [darkMode, setDarkMode] = useState(true);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <Router>
      <div className={`app ${darkMode ? 'dark' : 'light'}`}>
        <nav className="navbar">
          <div className="navbar-container">
            <Link to="/" className="logo" onClick={() => setIsMenuOpen(false)}>
              <span className="logo-icon">🌍</span>
              <span className="logo-text">
                <span className="logo-primary">World</span>
                <span className="logo-secondary">Time</span>
              </span>
            </Link>
            
            <button 
              className="mobile-menu-toggle"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
            >
              <span className={`hamburger ${isMenuOpen ? 'active' : ''}`}></span>
            </button>

            <div className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
              <Link 
                to="/" 
                className="nav-link"
                onClick={() => setIsMenuOpen(false)}
              >
                <span className="nav-icon">🏠</span>
                <span>Home</span>
              </Link>
              <Link 
                to="/about" 
                className="nav-link"
                onClick={() => setIsMenuOpen(false)}
              >
                <span className="nav-icon">ℹ️</span>
                <span>About</span>
              </Link>
              
              <button 
                className="theme-toggle" 
                onClick={() => setDarkMode(!darkMode)}
                title={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
              >
                <span className="theme-icon">{darkMode ? '☀️' : '🌙'}</span>
                <span className="theme-label">{darkMode ? 'Light' : 'Dark'}</span>
              </button>
            </div>
          </div>
        </nav>

        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/city/:cityId" element={<CityDetails />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </main>

        <footer className="footer">
          <p>Powered by <strong>JavaScript Intl API</strong> | © 2026 World Time App</p>
        </footer>
      </div>
    </Router>
  );
}

export default App;
