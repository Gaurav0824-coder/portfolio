import React from "react";

const skills = [
  { name: "HTML & CSS", level: "Advanced" },
  { name: "JavaScript (ES6+)", level: "Advanced" },
  { name: "React.js", level: "Intermediate" },
  { name: "Node.js & Express", level: "Intermediate" },
  { name: "MongoDB / MySQL", level: "Intermediate" },
  { name: "Git & GitHub", level: "Intermediate" },
];

const Skills = () => (
  <section className="section">
    <h2>Skills</h2>
    <div className="skills-grid">
      {skills.map((skill) => (
        <div key={skill.name} className="skill-card">
          <h3>{skill.name}</h3>
          <p>{skill.level}</p>
        </div>
      ))}
    </div>
  </section>
);

export default Skills;
