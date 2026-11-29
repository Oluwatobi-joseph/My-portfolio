import React from "react";
import { FiLayers, FiTarget, FiCompass } from "react-icons/fi";

export default function About() {
  return (<>
    <section className="about section-wrap section-space" id="about">
      <div className="section-heading"><span className="section-number">01 / ABOUT</span><span className="section-side-note">A LITTLE ABOUT MY PRACTICE</span></div>
      <div className="about-grid">
        <div className="about-lead"><p className="eyebrow">THE PERSON BEHIND THE WORK</p><h2>Creative by instinct.<br /><em>Strategic by nature.</em></h2></div>
        <div className="about-copy">
          <p className="large-copy">
            I’m a multidisciplinary creative, product manager and
            product manager with an eye for visual detail and a
            mind for how things work. 
            </p>
          <p>I enjoy turning ideas into clear, engaging visual 
            experiences. From brand identity and product packaging to 
            digital communication, I approach each brief by first 
            understanding the purpose behind it, the people it is meant 
            to reach and the feeling it should leave behind.</p>
          <p>My work brings together creativity and organisation. I care about the small design decisions that make a visual feel considered, but I also value the planning, collaboration and problem-solving that help an idea move from an early thought to a finished outcome.</p>
          <p>
            As a creative director and product manager, I lead ideas from
            concept to delivery. I shape the vision, guide the creative
            direction, and make sure every design, product and experience
            stays true to the story it is meant to tell.  
          </p>
          <div className="signature-line"><span>FASE</span><small>CREATIVE DIRECTOR / PRODUCT MANAGER</small></div>
        </div>
      </div>
      <div className="strengths-grid">
        <article className="strength-card"><FiLayers />
        <span>01</span><h3>Visual Design & Art Direction</h3>
        <p>
          developing and directing visual assets, compositions, 
          campaigns and presentations.   
          </p></article>
        <article className="strength-card"><FiTarget />
        <span>02</span><h3>Product Management</h3>
        <p>
          organising tasks, timelines, feedback, coordinaton, and 
          delivery so creative work moves forward
          </p></article>
        <article className="strength-card"><FiCompass />
        <span>03</span><h3>Brand Development</h3>
        <p>
          helping ideas and businesses express a recognisable identity
          and coherent message.
          </p></article>
      </div>
    </section>
  </>);
}
