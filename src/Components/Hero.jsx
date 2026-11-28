import React from "react";
import { FiArrowDown } from "react-icons/fi";

export default function Hero() {
  return (<>
    <section className="hero section-wrap" id="home">
      <div className="hero-topline">
        <span>MULTIDISCIPLINARY CREATIVE</span>
        <span>CREATIVE DIRECTOR
           · BRAND DEVELOPMENT · PRODUCT MANAGEMENT
        </span>
      </div>
      <div className="hero-content">
        <p className="eyebrow">
          <span className="eyebrow-dot" />
           CREATIVE THINKING, MADE VISIBLE
           </p>
        <h1>Ideas with<br /><em>intention.</em></h1>
        <div className="hero-bottom">
          <p className="hero-intro">
            I’m FASE CREATIVES — a Multidisciplinary 
            creative director and product manager making 
            overall idea, mood, message and execution 
            direction.
            </p>
          <a href="#work" className="round-link" 
          aria-label="Explore selected work">
            <FiArrowDown /></a>
          <div className="hero-index">
            <span>01</span>
            <span className="index-rule" />
            <span>05</span>
            </div>
        </div>
      </div>
      <div className="hero-orbit orbit-one" />
      <div className="hero-orbit orbit-two" />
      <div className="hero-stamp">
        <span>FASE</span>
        <small>DESIGN<br />WITH<br />PURPOSE</small></div>
    </section>
  </>);
}
