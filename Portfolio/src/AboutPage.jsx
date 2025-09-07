import React from "react";
import "./AboutPage.css";
import Navbar from "./Navbar";
import Footer from "./Footer";


const AboutPage = () => (
  <>
    <main id="main">
      <section id="about" className="about-section about-fullscreen">
        <div className="about-container">
          <div className="about-row">
            <div className="about-img-col">
              <img
                src="public\pic1.jpg"
                className="about-profile-img"
                alt="Profile"
              />
            </div>
            <div className="about-content-col">
              <h2 className="about-title">About Me</h2>
              <p className="about-description">
                Hi, I'm V. Ganga Devi, a passionate Web and Python developer. I love building efficient, scalable, and innovative projects. I enjoy problem-solving and exploring Python libraries & frameworks (like OpenCV) to enhance my technical skills and create impactful applications
              </p>
              <h3 className="about-heading">Passionate Designer & Web Innovator</h3>
              <p className="about-description">
                I am a passionate designer and developer with a focus on creating
                user-friendly and visually appealing websites. I enjoy combining
                creativity and technical skills to build projects that work smoothly
                and look great. Always eager to learn new things and improve my skills
                to deliver the best results.
              </p>
              <div className="about-details-row">
                <ul className="about-details-list">
                  <li><strong>Birthday:</strong> 16 July 2005</li>
                  <li><strong>Phone:</strong> +91 6303797733</li>
                  <li><strong>City:</strong> Kadapa, Andhra Pradesh</li>
                </ul>
                <ul className="about-details-list">
                  <li><strong>Age:</strong> 21</li>
                  <li><strong>Email:</strong> gangavelpula16@gmail.com</li>
                  <li><strong>Freelance:</strong> Available</li>
                  <li><strong>Strength:</strong> Self-motivated</li>
                </ul>
              </div>
            </div>
          </div>

          {/* ✅ Skills Section */}
          <div className="about-technologies">
            <h1>Skills</h1>
            <h2 className="about-title">-------- Technical Skills --------</h2>

            <div className="skills-grid">
              <div className="skill-box">C</div>
              <div className="skill-box">C++</div>
              <div className="skill-box">Java</div>
              <div className="skill-box">ReactJS</div>
              <div className="skill-box">Python</div>
              <div className="skill-box">JavaScript</div>
              <div className="skill-box">HTML</div>
              <div className="skill-box">CSS</div>
              <div className="skill-box">SQL</div>
              <div className="skill-box">Django</div>
            </div>
          </div>
          {/* ✅ Soft Skills Section */}
          <div className="about-softskills">
            <h2 className="about-title">-------- Soft Skills --------</h2>
            <ul className="softskills-list">
              <li>✔ Good communication skills</li>
              <li>✔ Leadership qualities & time management</li>
              <li>✔ Problem solving & interpersonal skills</li>
              <li>✔ Creative thinking & innovation</li>
              <li>✔ Researching innovative ideas</li>
            </ul>
          </div>
          <div className="about-softskills">
            <h2 className="about-title">-------- Hobbies --------</h2>
            <ul className="softskills-list">
              <li>✔ I Love to design and decorating home spaces.</li>
              <li>✔ I Love to draw the different type of acrylic painting.</li>
              <li>✔ I Love practise the classical dance.</li>
              <li>✔ I Love to eat different kinds of foods.
              </li>
            </ul>
          </div>
        </div>
      </section>
    </main>
    <Footer />
  </>
);

export default AboutPage;
