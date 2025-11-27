import React from "react";

const Resume = () => (
  <section className="section">
    <h2>Resume</h2>
    <p>
      Here’s a quick overview of my experience. You can also download my full
      resume as a PDF.
    </p>
    <a href="/YourName-Resume.pdf" className="btn-primary" download>
      Download Resume
    </a>
    <div className="timeline">
      <div className="timeline-item">
        <h3>Front-End Developer</h3>
        <span>Company XYZ · 2023 – Present</span>
        <p>
          Building modern, responsive user interfaces using React and REST APIs.
        </p>
      </div>
      <div className="timeline-item">
        <h3>Web Developer Intern</h3>
        <span>Company ABC · 2022 – 2023</span>
        <p>Worked on landing pages, dashboards, and internal tools.</p>
      </div>
    </div>
  </section>
);

export default Resume;
