import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="logo">MovieAI</div>
      <div className="links">
        <Link to="/">Home</Link>
        <Link to="/dashboard">Recommendations</Link>
        <Link to="/login" className="login-btn">Login</Link>
      </div>
    </nav>
  );
};

export default Navbar;