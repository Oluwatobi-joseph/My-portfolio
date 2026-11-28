import React from "react";
import { FiLayers, FiTarget, FiCompass } from "react-icons/fi";

export default function About() {
  return (<>
    <section className="about section-wrap section-space" id="about">
      <div className="section-heading"><span className="section-number">01 / ABOUT</span><span className="section-side-note">A LITTLE ABOUT MY PRACTICE</span></div>
      <div className="about-grid">
        <div className="about-lead"><p className="eyebrow">THE PERSON BEHIND THE WORK</p><h2>Creative by instinct.<br /><em>Strategic by nature.</em></h2></div>
        <div className="about-copy">
          <p className="large-copy">I’m a graphic designer and product manager with an eye for visual detail and a mind for how things work.</p>
          <p>I enjoy turning ideas into clear, engaging visual experiences. From brand identity and product packaging to digital communication, I approach each brief by first understanding the purpose behind it, the people it is meant to reach and the feeling it should leave behind.</p>
          <p>My work brings together creativity and organisation. I care about the small design decisions that make a visual feel considered, but I also value the planning, collaboration and problem-solving that help an idea move from an early thought to a finished outcome.</p>
          <p>I use tools such as Canva as part of my creative process, while keeping the thinking, direction and execution intentional. I believe the tool is only one part of the work; the idea and the care behind it are what make the difference.</p>
          <div className="signature-line"><span>FASE</span><small>CREATIVE DIRECTOR / PRODUCT MANAGER</small></div>
        </div>
      </div>
      <div className="strengths-grid">
        <article className="strength-card"><FiLayers /><span>01</span><h3>Visual storytelling</h3><p>Building visual languages that communicate clearly and give ideas a recognisable character.</p></article>
        <article className="strength-card"><FiTarget /><span>02</span><h3>Product thinking</h3><p>Looking beyond the surface to understand users, goals, priorities and the experience as a whole.</p></article>
        <article className="strength-card"><FiCompass /><span>03</span><h3>Organised execution</h3><p>Bringing structure to creative work through thoughtful planning, consistency and attention to detail.</p></article>
      </div>
    </section>
  </>);
}
