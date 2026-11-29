import React from "react";
import { FiMove } from "react-icons/fi";

export default function Education() {
 return (<>
        <section className="education section-space" id="education">
          <div className="section-wrap">
            <div className="section-heading"><span className="section-number">04 / EDUCATION</span><span className="section-side-note">LEARNING THAT INFORMS THE WORK</span></div>
            <div className="education-grid">
              <div>
                <p className="eyebrow">ACADEMIC BACKGROUND</p>
                <h2>Different disciplines.<br />
                <em>A wider perspective.</em></h2></div>
              <article className="education-card">
                <div className="education-top"><span>FORMAL EDUCATION</span>
                <span className="education-icon"><FiMove /></span></div>
                <p className="degree-label">FIELD OF STUDY</p>
                <h3>Transport and Logistics</h3>
                <h4>Nigerian Army University, Biu</h4>
                <div className="education-divider" />
                <p>My studies in Transport and Logistics provided a 
                  foundation in systems, coordination, planning and the 
                  movement of people and resources. It has helped shape a 
                  practical way of thinking: understanding how different 
                  parts connect, how processes can work better and how to 
                  keep a wider objective in view.</p><p>That perspective 
                  complements my creative practice. It informs how I approach
                  product management, organise projects and think about the 
                  journey a person takes when interacting with a product, 
                  service or visual message.</p>
                  <span className="education-foot">BSc, TRANSPORT & LOGISTICS - 
                    Nigerian Army University BIU (2020-2025)
                    </span></article>
            </div>
          </div>
        </section>
 </>);
}
