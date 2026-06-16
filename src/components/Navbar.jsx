import React, { useState, useEffect } from 'react';
import './Navbar.css';
import ThemeToggle from './ThemeToggle';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`navbar ${scrolled ? 'glass-nav' : ''}`}>
      <div className="container navbar-container">
        <a href="#" className="logo">
          <span className="logo-icon">✨</span>
          <span className="logo-text">Stack<span className="text-gradient">ora</span></span>
        </a>
        
        <nav className="nav-links">
          <a href="#packs" className="nav-link">Packs</a>
          <a href="#bundles" className="nav-link">Bundles</a>
          <a href="#freebies" className="nav-link">Freebies</a>
          <a href="#pricing" className="nav-link">Pricing</a>
        </nav>

        <div className="nav-actions">
          <button className="btn btn-secondary nav-login">Login</button>
          <button className="btn btn-primary nav-signup">Sign Up Free</button>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
};

export default Navbar;
