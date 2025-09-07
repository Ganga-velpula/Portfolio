import React from "react";
import "./HomePage.css";

const Navbar = () => {
  return (
    <nav className="navbar navbar-top" style={{background: "rgba(158, 149, 149, 0.5)", boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)", backdropFilter: "blur(10px)", borderBottom: "1px solid rgba(255, 255, 255, 0.3)"}}>
      <div className="navbar-left">
        {/* Portfolio name/logo */}
        <span className="portfolio-name" style={{fontSize:"3rem"}}> MyPortfolio</span>
      </div>
      <ul className="navbar-right">
        <li><a href="#home">Home</a></li>
        <li><a href="#about">About</a></li>
        <li><a href="#resume">Resume</a></li>
  <li><a href="#projects">Projects</a></li>

        <li><a href="#contact">Contact</a></li>
      </ul>
    </nav>
  );
};

export default Navbar;
