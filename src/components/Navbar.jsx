import React from 'react';

const Navbar = ({ onLoginClick, onRegisterClick, activeLink, onNavigate }) => {
  return (
    <nav className="navbar glass-panel">
      <div className="logo">
        <span className="logo-icon">🌱</span>
        <span className="logo-text">Smart Farmer</span>
      </div>
      <ul className="nav-links">
        <li>
          <a 
            href="#home" 
            className={activeLink === 'home' ? 'active-link' : ''}
            onClick={(e) => { e.preventDefault(); if(onNavigate) onNavigate('home'); }}
          >
            Home
          </a>
        </li>
        <li>
          <a 
            href="#get-started" 
            className={activeLink === 'get-started' ? 'active-link' : ''}
            onClick={(e) => { e.preventDefault(); if(onNavigate) onNavigate('get-started'); }}
          >
            Get Started
          </a>
        </li>
        <li>
          <a 
            href="#market" 
            className={activeLink === 'market' ? 'active-link' : ''}
            onClick={(e) => { e.preventDefault(); if(onNavigate) onNavigate('market'); }}
          >
            Market Prices
          </a>
        </li>
        <li>
          <a href="#" className={activeLink === 'dashboard' ? 'active-link' : ''} onClick={(e) => { e.preventDefault(); if(onLoginClick) onLoginClick(); }}>Farmer Dashboard</a>
        </li>
      </ul>
      <div className="nav-actions">
        <button className="lang-toggle" title="Change Language">🌐</button>
        <button className="btn btn-outline" onClick={onLoginClick}>Login</button>
        <button className="btn btn-primary" onClick={onRegisterClick}>Register</button>
      </div>
    </nav>
  );
};
export default Navbar;