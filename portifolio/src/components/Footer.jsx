import React from "react";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="site-footer">
      <div className="footer-inner">

        <div className="footer-brand">
          <h3 className="footer-logo">emy<span className="logo-dot"></span></h3>
          <p className="footer-tagline">
            arte · código · descoberta
          </p>
        </div>

        <div className="footer-links-col">
          <p className="footer-col-title">navegar</p>
          <a href="#home">home</a>
          <a href="#sobre">sobre</a>
          <a href="#projetos">projetos</a>
          <a href="#contato">contato</a>
        </div>

        <div className="footer-links-col">
          <p className="footer-col-title">// social</p>
          <a href="https://github.com/emyvicsouza/React" target="_blank" rel="noreferrer">
            github
          </a>
          <a href="https://www.instagram.com/esd0ll/" target="_blank" rel="noreferrer">
            instagram
          </a>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2025 emy — feito com amor e muito café</p>
      </div>
    </footer>
  );
};

export default Footer;
