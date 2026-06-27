import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Diamond, Menu, X, LogOut, User, LayoutDashboard, LogIn, UserPlus } from 'lucide-react';

const Navbar = () => {
  const { isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    setIsMobileMenuOpen(false);
    navigate('/');
  };

  const closeMenu = () => setIsMobileMenuOpen(false);

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-brand" onClick={closeMenu}>
          <Diamond className="brand-icon" />
          <span>Aura Jewels</span>
        </Link>
        
        {/* Desktop Menu */}
        <div className="navbar-menu desktop-only">
          {isAuthenticated ? (
            <>
              <Link to="/dashboard" className="nav-link">
                <LayoutDashboard size={18} /> Dashboard
              </Link>
              <Link to="/profile" className="nav-link">
                <User size={18} /> Profile
              </Link>
              <button onClick={handleLogout} className="btn-nav btn-logout">
                <LogOut size={18} /> Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="nav-link">
                <LogIn size={18} /> Login
              </Link>
              <Link to="/signup" className="btn-nav btn-primary">
                <UserPlus size={18} /> Sign Up
              </Link>
            </>
          )}
        </div>

        {/* Mobile menu toggle */}
        <button 
          className="mobile-menu-btn mobile-only"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="mobile-menu">
          {isAuthenticated ? (
            <>
              <Link to="/dashboard" className="mobile-nav-link" onClick={closeMenu}>
                <LayoutDashboard size={18} /> Dashboard
              </Link>
              <Link to="/profile" className="mobile-nav-link" onClick={closeMenu}>
                <User size={18} /> Profile
              </Link>
              <button onClick={handleLogout} className="mobile-nav-link text-danger">
                <LogOut size={18} /> Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="mobile-nav-link" onClick={closeMenu}>
                <LogIn size={18} /> Login
              </Link>
              <Link to="/signup" className="mobile-nav-link btn-primary-text" onClick={closeMenu}>
                <UserPlus size={18} /> Sign Up
              </Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
