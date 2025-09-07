import React from "react";
import "./Footer.css";

const Footer = () => (
  <footer className="footer">
    <div className="footer-content">
      <span className="footer-name">&copy; {new Date().getFullYear()} Ganga Devi Velpula</span>
      <span className="footer-links">
        <a href="mailto:gangavelpula16@gmail.com">Email</a>
        <a href="https://www.linkedin.com/in/ganga-devi-velpula-565997301/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        <a href="https://github.com/Ganga-velpula" target="_blank" rel="noopener noreferrer">GitHub</a>
      </span>
    </div>
  </footer>
);

export default Footer;
