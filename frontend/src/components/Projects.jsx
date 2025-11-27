import React from "react";

const projects = [
  {
    title: "Portfolio Website",
    description:
      "A personal portfolio built with React showcasing my skills and projects.",
    techStack: ["React", "CSS", "JavaScript"],
    repoUrl: "#",
  },
  {
    title: "Todo App",
    description: "A simple todo application with CRUD functionality.",
    techStack: ["React", "Node.js", "MongoDB"],
    repoUrl: "#",
  },
];

const Projects = () => (
  <section className="section">
    <h2>Projects</h2>
    <div className="projects-grid">
      {projects.map((p, index) => (
        <article key={index} className="project-card">
          <h3>{p.title}</h3>
          <p>{p.description}</p>
          <p className="tech-stack">{p.techStack.join(" · ")}</p>
          <div className="project-links">
            {p.demoUrl && <a href={p.demoUrl}>Live Demo</a>}
            {p.repoUrl && <a href={p.repoUrl}>Source Code</a>}
          </div>
        </article>
      ))}
    </div>
  </section>
);

export default Projects;
