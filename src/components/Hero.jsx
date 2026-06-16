import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero" id="home">
      <div className="hero-glow"></div>
      <div className="container hero-container">
        <div className="hero-content">
          <div className="badge animate-fade-in">
            <span className="badge-dot"></span>
            New: Viral Shorts Prompt Pack
          </div>
          <h1 className="hero-title animate-fade-in delay-100">
            Premium editing assets without the <span className="text-gradient">premium price tag.</span>
          </h1>
          <p className="hero-subtitle animate-fade-in delay-200">
            The ultimate library for content creators and video editors. 
            Access high-quality VFX, transitions, LUTs, and AI prompts in one affordable platform.
          </p>
          <div className="hero-cta animate-fade-in delay-300">
            <button className="btn btn-primary btn-lg">Browse Packs</button>
            <button className="btn btn-secondary btn-lg">Get Free Assets</button>
          </div>
          
          <div className="hero-stats animate-fade-in delay-300">
            <div className="stat-item">
              <span className="stat-value">50+</span>
              <span className="stat-label">Editing Packs</span>
            </div>
            <div className="stat-item">
              <span className="stat-value">25+</span>
              <span className="stat-label">Prompt Packs</span>
            </div>
            <div className="stat-item">
              <span className="stat-value">10k+</span>
              <span className="stat-label">Happy Creators</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
