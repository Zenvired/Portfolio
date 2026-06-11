import React from "react";
import "./Hero.css";

const Hero: React.FC = () => (
  <div className="hero-bg">
    {/* Left Side */}
    <div className="hero-main">
      <div className="collab-badge orange">
        ● AVAILABLE FOR COLLABORATION
      </div>
      <h1>
        Hi, I’m <span className="accent">Abdullah</span><br />
        <span className="accent">Ishaq</span>
      </h1>
      <p className="subtitle">
        15 year old AI/ML engineer and scientist who builds native applications,
        designs game mechanics, and optimizes every layer of the stack from
        backend to bare metal.
      </p>
      <div className="hero-buttons">
        <button className="primary">Inspect Projects</button>
        <button className="secondary">GitHub Profile</button>
        <button className="secondary">Say Hello</button>
      </div>
      <div className="hero-info-cards">
        <div className="info-card">
          <span className="number">15</span>
          <span>YEARS OF AGE</span>
        </div>
        <div className="info-card">
          <span className="number">6+</span>
          <span>TECH STACKS</span>
        </div>
        <div className="info-card">
          <span className="number">3+</span>
          <span>YEARS CODING</span>
        </div>
      </div>
    </div>
    {/* Right Side Card */}
    <div className="hero-ai-card">
      <div className="ai-collab-badge green">
        ● Available for collaboration
      </div>
      <div className="ai-badge-circle">
        <span className="ai-text">AI</span>
      </div>
      <div className="ai-skill-pills">
        <span>Python Development</span>
        <span>Web Engineering</span>
        <span>Game Architecture</span>
        <span>Minecraft Plugin/Mods</span>
        <span>System Optimization</span>
      </div>
    </div>
  </div>
);

export default Hero;
