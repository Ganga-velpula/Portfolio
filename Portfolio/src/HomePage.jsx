import React, { useState, useEffect } from "react";
import "./HomePage.css";
import AboutPage from "./AboutPage";
import ResumePage from "./ResumePage";
import ProjectsInternsPage from "./ProjectsInternsPage";
import ContactPage from "./ContactPage";
import Footer from "./Footer";
import Navbar from "./Navbar";

// Import icons
import { FaAmazon, FaGithub, FaInstagram, FaLinkedin, FaTwitter } from "react-icons/fa";

const HomePage = () => {
  const [page, setPage] = useState("home");

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash === "#about") setPage("about");
      else if (hash === "#resume") setPage("resume");
      else if (hash === "#projects") setPage("projects");
      else if (hash === "#contact") setPage("contact");
      else setPage("home");
    };
    window.addEventListener("hashchange", handleHashChange);
    handleHashChange();
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  if (page === "contact") {
    return (
      <>
        <Navbar />
        <ContactPage />
      </>
    );
  }

  if (page === "about") {
    return (
      <>
        <Navbar />
        <AboutPage />
      </>
  
    );
  }

  if (page === "resume") {
    return (
      <>
        <Navbar />
        <ResumePage />
  <Footer />
      </>
    );
  }

  if (page === "projects") {
    return (
      <>
        <Navbar />
  <Footer />
        <ProjectsInternsPage initialFilter="all" />
      </>
    );
  }

  // Default Home Page
  return (
    <div className="homepage-container">

      <div className="hero-section">
        <img
          src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1500&q=80"
          alt="Hero"
          className="hero-image"
        />
        <Navbar />
        <div className="hero-content">
  
          <h1>Welcome to My Portfolio</h1>
          
          {/* Get Started button → About Page */}
          <button
            className="get-started-btn"
            onClick={() => (window.location.hash = "#about")}
          >
            Get Started
          </button>

          {/* Social Media Icons */}
          <div className="social-links">
            <a href="https://github.com/yourusername" target="_blank" rel="noopener noreferrer">
              <FaInstagram />
            </a>
            <a href="https://github.com/Ganga-velpula" target="_blank" rel="noopener noreferrer">
              <FaGithub />
            </a>
            <a href="https://www.linkedin.com/in/ganga-devi-velpula-565997301/" target="_blank" rel="noopener noreferrer">
              <FaLinkedin />
            </a>
            <a href="https://twitter.com/yourusername" target="_blank" rel="noopener noreferrer">
              <FaTwitter />
            </a>
            <a href="https://github.com/yourusername" target="_blank" rel="noopener noreferrer">
              <FaAmazon />
            </a>
          </div>
        </div>
      </div>
  <Footer />
    </div>
  );
};

export default HomePage;
