import React from "react";
import "./ResumePage.css";
import Navbar from "./Navbar";

const ResumePage = () => (
  <div className="resume-page" >
    <h1 className="resume-title">Ganga Devi Velpula</h1>
    <p className="resume-contact">
      D/o. V. GangiSetty<br />
      Mobile: 6303797733 | Email: gangavelpula16@gmail.com<br />
      Kadapa – 516003, Andhra Pradesh, India
    </p>
    <section className="resume-section">
      <h2>Career Objective</h2>
      <p style={{fontSize:"1.3rem"}}>Looking for an opportunity to work in a forward-thinking organization where I can apply my academic and project experience in web development, learn from experienced engineers, and contribute to meaningful software products.</p>
    </section>
    <section className="resume-section">
      <h2>Educational Qualification</h2>
      <ul>
        <li><strong>B. Tech (Computer Science Engineering)</strong>, KSRM College of Engineering, 2026 (Passed out), CGPA: 9.2</li>
        <li><strong>Diploma (Computer Engineering)</strong>, Govt. Polytechnic College, Vempalli, 2023, CGPA: 8.7</li>
        <li><strong>SSC</strong>, Saint Joseph’s English Medium High School, Kadapa, 2020, Percentage: 7.8</li>
      </ul>
    </section>
    <section className="resume-section">
      <h2>Technical Projects</h2>
      <ul>
        <li><strong>Clap Switch:</strong> Developed a sound-activated control system using microcontroller programming and signal processing techniques. Designed and implemented a circuit to detect clapping patterns for toggling electrical appliances, incorporating noise filtering and relay integration.</li>
        <li><strong>Portfolio:</strong> Designed and developed a responsive portfolio website using modern web technologies, implemented interactive UI/UX features, optimized performance for faster load times, and ensured cross-browser compatibility. Demonstrated expertise in HTML, CSS, JS, and web hosting.</li>
        <li><strong>Udemy Clone – Online Learning Platform:</strong> Designed and developed a full-stack Udemy-like website using React.js and Django. Implemented user authentication, course management, and responsive UI with RESTful API integration and PostgreSQL database.</li>
        <li><strong>E-commerce (Arts Shop):</strong> Developed an e-commerce platform for an arts shop for artists to showcase and sell their artworks. The platform includes a user-friendly interface for browsing various art categories, secure payment integration, and a personalized shopping experience.</li>
        <li><strong>Handsmen Threads (Salesforce Platform):</strong> Developed a CRM-integrated solution on the Salesforce platform for Handsmen Threads to streamline sales and customer relationship management. Implemented custom objects, automation flows, and dashboards to enhance sales tracking and customer engagement.</li>
        <li><strong>Bone Fracture Structure Detection (Streamlit - Aimers Association):</strong> Built an AI-powered web application using Streamlit to detect and visualize bone fracture patterns from X-ray images. Integrated machine learning models for accurate classification and real-time image processing.</li>
      </ul>
    </section>
    <section className="resume-section">
      <h2>Internships</h2>
      <ul>
        <li><strong>Salesforce Developer Intern – HandsMen Threads</strong> (Remote, May 2025 – July 2025): Customized Salesforce CRM with automation flows and custom dashboards. Developed Lightning Web Components to improve user interaction. Improved lead tracking and communication by integrating email workflows.</li>
        <li><strong>Gen AI Intern – AIMERS Association</strong> (Remote, May 2025 – July 2025): Built a Streamlit-based web app for detecting bone fractures from X-rays. Integrated ML models for real-time image classification and visualization. Collaborated with researchers to ensure accuracy and usability of the app.</li>
      </ul>
    </section>
    <section className="resume-section">
      <h2>Certifications</h2>
      <ul>
        <li><strong>certified System Administrator </strong>:-- Through the servicenow platform-2025</li>
        <li><strong>Certified as Sytem Admintrator </strong>:- Thorough the Salesfroce platform</li>
        <li><strong>certified in python programming </strong>:-- Through the Prepinsta and Cisco platform-2025</li>
        <li><strong>IBM Hacthon </strong>:-- National Even-2025</li>
        <li><strong>Introduction to Artifical Intelligence</strong>:-- from Simplilearn Skillup-2024</li>
        <li><strong>Introduction Agile Scrum</strong>:-- from Simplilearn-2024</li>
        <li><strong>WebEB-A-THON-2.O</strong>:-- from Workshop-2024</li>
        <li><strong>Gaming Workshop</strong>:-- from KSRMCE-2023</li>
        </ul>
    </section>
    <section className="resume-section">
      <h2>Skills</h2>
      <ul>
        <li><strong>Programming Languages:</strong> C, C++, Python</li>
        <li><strong>Web Development:</strong> HTML, CSS, JavaScript</li>
        <li><strong>Frameworks/Libraries:</strong> React.js, Django</li>
        <li><strong>Database & Tools:</strong> MySQL, MS Office, VS Code, Postman</li>
        <li><strong>Soft Skills:</strong> Communication, Team Leadership, Problem Solving</li>
      </ul>
    </section>
    
    <section className="resume-section">
      <h2>Personal Strengths</h2>
      <ul>
        <li>Quick learner with strong problem-solving abilities</li>
        <li>Passionate about software development and continuous learning</li>
      </ul>
    </section>
    <section className="resume-section">
      <h2>Languages Known</h2>
      <ul>
        <li>Speak: Telugu, English</li>
        <li>Read & Write: Telugu, English</li>
      </ul>
    </section>
    
  </div>
);

export default ResumePage;
