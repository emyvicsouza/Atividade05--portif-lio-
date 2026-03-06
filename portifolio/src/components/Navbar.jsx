import React, { useState, useEffect } from "react";
import './Navbar.css';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-logo">emily<span className="logo-dot">.</span></div>
      <ul className="nav-links">
        <li><a href="#home">home</a></li>
        <li><a href="#sobre">sobre</a></li>
        <li><a href="#projetos">projetos</a></li>
        <li><a href="#contato">contato</a></li>
      </ul>
    </nav>
  );
};

export default Navbar;
