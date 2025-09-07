import React, { useState } from "react";
import "./ProjectsInternsPage.css";

const projects = [
  {
    title: "Clap Switch",
    image: "public/clap switch.jpeg",
    description:
      "Developed a sound-activated control system using microcontroller programming and signal processing techniques. Designed and implemented a circuit to detect clapping patterns for toggling electrical appliances, incorporating noise filtering and relay integration.",
  },
  {
    title: "Portfolio Website",
    image: "public/portfolio.png",
    description:
      "Designed and developed a responsive portfolio website using modern web technologies, implemented interactive UI/UX features, optimized performance for faster load times, and ensured cross-browser compatibility.",
  },
  {
    title: "Udemy Clone",
    image: "public/udemy 1.png",
    description:
      "Designed and developed a full-stack Udemy-like website using React.js and Django. Implemented user authentication, course management, and responsive UI with RESTful API integration and PostgreSQL database.",
  },
  {
    title: "FullStack Learning Platform",
    image: "public/udemy.png",
    description:
      "This project is a FullStack Learning Portal featuring a responsive interface with Home, About, Courses, Quiz, and Certification sections. Users can explore course content, learn about the importance and features of full-stack development, take quizzes to test their knowledge, and earn certifications upon successful completion.",
  },
  {
    title: "Handsmen Threads (Salesforce Platform)",
    image: "public/handsmen threads.jpeg",
    description:
      "Developed a CRM-integrated solution on the Salesforce platform for Handsmen Threads to streamline sales and customer relationship management. Implemented custom objects, automation flows, and dashboards to enhance sales tracking and customer engagement.",
  },
  {
    title: "Bone Fracture Structure Detection",
    image: "public/bone.jpeg",
    description:
      "Built an AI-powered web application using Streamlit to detect and visualize bone fracture patterns from X-ray images. Integrated machine learning models for accurate classification and real-time image processing.",
  },
];

const interns = [
  {
    title: "Salesforce Developer Intern – HandsMen Threads",
    image: "public/salesfroce.jpeg",
    description:
      "Customized Salesforce CRM with automation flows and custom dashboards. Developed Lightning Web Components to improve user interaction. Improved lead tracking and communication by integrating email workflows.",
  },
  {
    title: "Gen AI Intern – AIMERS Association",
    image: "public/gen ai.jpeg",
    description:
      "Built a Streamlit-based web app for detecting bone fractures from X-rays. Integrated ML models for real-time image classification and visualization. Collaborated with researchers to ensure accuracy and usability of the app.",
  },
];

const ProjectsInternsPage = ({ initialFilter = "all" }) => {
  const [filter, setFilter] = useState(initialFilter);

  let items = [];
  if (filter === "all") items = [...projects, ...interns];
  else if (filter === "projects") items = projects;
  else if (filter === "interns") items = interns;

  return (
    <section
      id="projects-interns"
      className={`projects-interns-page 
        ${filter === "interns" ? "interns-bg" : ""} 
        ${filter === "projects" ? "projects-bg" : ""}`}
    >
      <div className="filter-buttons">
        <button
          className={filter === "all" ? "active" : ""}
          onClick={() => setFilter("all")}
        >
          All
        </button>
        <button
          className={filter === "projects" ? "active" : ""}
          onClick={() => setFilter("projects")}
        >
          Projects
        </button>
        <button
          className={filter === "interns" ? "active" : ""}
          onClick={() => setFilter("interns")}
        >
          Interns
        </button>
      </div>

  <div className={`items-list${items.length === 1 ? " single-item" : ""}${filter === "interns" ? " interns-row" : ""}`}>
        {items.map((item, idx) => {
          const isProject = projects.includes(item);
          return (
            <div
              className={`item-card ${isProject ? "project-card" : "intern-card"}`}
              key={idx}
            >
              <img src={item.image} alt={item.title} className="item-image" />
              <div className="item-info">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default ProjectsInternsPage;
