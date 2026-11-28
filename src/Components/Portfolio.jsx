import React from "react";
import { FiArrowUpRight } from "react-icons/fi";
import { projects } from "../data/projects";

export default function Portfolio({ onSelectProject }) {
 return (<>
        <section className="work section-space" id="work">
          <div className="section-wrap">
            <div className="section-heading"><span className="section-number">02 / SELECTED WORK</span><span className="section-side-note">A FEW THINGS I’VE BEEN MAKING</span></div>
            <div className="work-heading"><h2>Made to make<br /><em>an impression.</em></h2><p>A selection of visual explorations and design work. Each project starts with a clear idea and is shaped around the message it needs to carry.</p></div>
            <div className="project-list">
              {projects.map(project => (
                <article className={`project-card ${project.className}`} key={project.number} onClick={() => onSelectProject(project)} tabIndex="0" onKeyDown={e => { if (e.key === 'Enter') onSelectProject(project); }} role="button" aria-label={`View ${project.title} project`}>
                  <div className="project-visual"><img src={project.image} alt={`${project.title} design`} loading="lazy" /><span className="view-project">VIEW PROJECT <FiArrowUpRight /></span></div>
                  <div className="project-meta"><span className="project-number">/{project.number}</span><div><h3>{project.title}</h3><p>{project.category}</p></div><FiArrowUpRight className="project-arrow" /></div>
                </article>
              ))}
            </div>
            <p className="work-footnote"><span /> MORE WORK IS ALWAYS IN PROGRESS — THIS IS A GROWING COLLECTION.</p>
          </div>
        </section>
 </>);
}
