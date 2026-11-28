import React from "react";
import { FiArrowUpRight, FiX } from "react-icons/fi";
import { navItems } from "../data/projects";
export function MenuOverlay({ menuOpen, closeMenu }) { 
      return (
            <>
      {menuOpen && <div className="menu-overlay" role="dialog" 
      aria-modal="true" aria-label="Main navigation">
      <div className="menu-overlay-top">
            <span>SIM / NAVIGATION</span>
            <button onClick={closeMenu} aria-label="Close navigation">
                  <FiX />
            </button>
      </div>
      <nav>{navItems.map(item => <a key={item.number} href={item.href} onClick={closeMenu}>
            <span>{item.number}</span>{item.label}<FiArrowUpRight /></a>)}
            </nav>
            <div className="menu-overlay-bottom">
                  <span>AVAILABLE FOR PROJECTS</span>
                  <a href="mailto:fobaro14@gmail.com">FOBARO14@GMAIL.COM</a>
                  </div>
            </div>}
            </>); }
export function ProjectModal({ selectedProject, setSelectedProject }) { return (<>
      {selectedProject && <div className="project-modal" role="dialog" aria-modal="true" aria-label={`${selectedProject.title} project details`} onMouseDown={e => { if (e.target === e.currentTarget) setSelectedProject(null); }}><div className="modal-panel"><button className="modal-close" onClick={() => setSelectedProject(null)} aria-label="Close project"><FiX /></button><div className="modal-image"><img src={selectedProject.image} alt={`${selectedProject.title} artwork`} /></div><div className="modal-copy"><span className="eyebrow">PROJECT / {selectedProject.number}</span><h2>{selectedProject.title}</h2><p>{selectedProject.description}</p><div className="tag-list">{selectedProject.tags.map(tag => <span key={tag}>{tag}</span>)}</div><a href="mailto:fobaro14@gmail.com?subject=Project%20enquiry" className="modal-enquire">ENQUIRE ABOUT A PROJECT <FiArrowUpRight /></a></div></div></div>}
</>); }
