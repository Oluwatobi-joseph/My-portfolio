import React from "react";
import { FiArrowUpRight, FiMail, FiPhone } from "react-icons/fi";
export default function Footer({ whatsappLink }) {
       return (<>
      <footer className="footer">
            <div className="section-wrap">
            <div className="footer-top">
            <a className="footer-logo" href="#home">
                  FASE<span>.</span>
            </a>
            <p>Thoughtful visuals.<br />
            Purposeful experiences.
            </p>
            <a href="#home" className="back-top">
                  BACK TO TOP <FiArrowUpRight />
            </a>
            </div>
            <div className="footer-bottom">
                  <span>© {new Date().getFullYear()}
                         SIM. ALL RIGHTS RESERVED.
                  </span>
                  <span>
                        DESIGNED WITH INTENTION
                  </span>
            <div className="social-links">
                  <a href="mailto:fobaro14@gmail.com"
                   aria-label="Email"><FiMail />
                   </a>
                   <a href={whatsappLink} target="_blank" 
                   rel="noreferrer" aria-label="WhatsApp">
                        <FiPhone />
                  </a>
                  </div>
                  </div>
                  </div>
      </footer>
</>); }
