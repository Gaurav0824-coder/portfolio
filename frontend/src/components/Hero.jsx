import React from "react";

const Hero = () => {
  return (
    <section className="hero">
      <div>
        <p className="hero-greeting">Hi, I’m</p>
        <h1>Gaurav Kumar</h1>
        <h2>Web Developer</h2>
        <p className="hero-text">
          I build clean, responsive web applications using React, Node.js, and
          modern web technologies.
        </p>
        <div className="hero-actions">
          <a href="#projects" className="btn-primary">
            View Projects
          </a>
          <a href="#contact" className="btn-outline">
            Hire Me
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
