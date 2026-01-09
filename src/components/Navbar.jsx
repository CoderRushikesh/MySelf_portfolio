import React from 'react';
import '../css/Navbar.css';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="nav-left">
        <span className="brand">@MySelf</span>
      </div>
      <ul className="nav-links">
        <li><a href="#masterclasses">Home</a></li>
        <li><a href="#projects">Projects</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
      
    </nav>
  );
};

export default Navbar;
