import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './PublicHeader.css';

export default function PublicHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <header className="pub-header" id="public-header">
      <div className="pub-header-inner container">
        <Link to="/" className="pub-logo" id="logo-link">
          <div className="pub-logo-icon">🚗</div>
          <div className="pub-logo-text">
            <span className="pub-logo-name">Driving Mitra</span>
            <span className="pub-logo-tag">Learn to Drive with Confidence</span>
          </div>
        </Link>

        <nav className={`pub-nav ${menuOpen ? 'open' : ''}`} id="main-nav">
          <Link to="/" className={`pub-nav-link ${isActive('/') ? 'active' : ''}`} id="nav-home" onClick={() => setMenuOpen(false)}>
            <span className="nav-icon">🏠</span> Home
          </Link>
          <Link to="/about" className={`pub-nav-link ${isActive('/about') ? 'active' : ''}`} id="nav-about" onClick={() => setMenuOpen(false)}>
            <span className="nav-icon">ℹ️</span> About Us
          </Link>
          <Link to="/feedback" className={`pub-nav-link ${isActive('/feedback') ? 'active' : ''}`} id="nav-feedback" onClick={() => setMenuOpen(false)}>
            <span className="nav-icon">💬</span> Feedback
          </Link>
          <Link to="/login" className="pub-nav-login btn btn-primary btn-sm" id="nav-login" onClick={() => setMenuOpen(false)}>
            Login
          </Link>
        </nav>

        <button className="pub-menu-btn" id="menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? '✕' : '☰'}
        </button>
      </div>
    </header>
  );
}
