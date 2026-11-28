import React from "react";
import { FiArrowUpRight, FiMail, FiPhone, FiCheckCircle } from "react-icons/fi";

export default function Contact({ whatsappLink }) {
 return (<>
        <section className="contact section-wrap section-space" id="contact">
          <div className="section-heading"><span className="section-number">05 / CONTACT</span><span className="section-side-note">HAVE SOMETHING IN MIND?</span></div>
          <div className="contact-main"><p className="eyebrow"><span className="eyebrow-dot" /> OPEN TO THE RIGHT OPPORTUNITIES</p><h2>Let’s make<br /><em>something matter.</em></h2><p className="contact-copy">Whether you have a brand that needs a visual voice, a product that needs thoughtful direction or an idea you are ready to bring to life, I’d love to hear about it. Share a little about what you have in mind and let’s start a conversation.</p><a className="contact-cta" href="mailto:fobaro14@gmail.com?subject=Let%E2%80%99s%20work%20together">START A CONVERSATION <FiArrowUpRight /></a></div>
          <div className="contact-details"><a href="mailto:fobaro14@gmail.com"><FiMail /><span><small>EMAIL</small>fobaro14@gmail.com</span><FiArrowUpRight /></a><a href={whatsappLink} target="_blank" rel="noreferrer"><FiPhone /><span><small>WHATSAPP</small>+234 814 886 8655</span><FiArrowUpRight /></a><div className="availability"><FiCheckCircle /><span><small>STATUS</small>Available for projects</span></div></div>
        </section>
 </>);
}
