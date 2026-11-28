import React from "react";
import { FiMenu, FiX } from "react-icons/fi";
import { navItems } from "../data/projects";

export function Header({ menuOpen, setMenuOpen, closeMenu }) {
  return (<>
    <header className="topbar">
      <a className="wordmark" href="#home" onClick={closeMenu} aria-label="SIM home">FASE<span>.</span></a>
      <span className="topbar-note">INDEPENDENT CREATIVE PRACTICE <i /> AVAILABLE FOR PROJECTS</span>
      <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close menu' : 'Open menu'}>
        {menuOpen ? <FiX /> : <FiMenu className="menu-icon" />} <span></span>
      </button>
    </header>
  </>);
}
export function Sidebar({ activeSection, whatsappLink }) {
  return (<>
    <aside className="side-rail" aria-label="Section navigation">
      <span className="rail-caption">EXPLORE</span>
      <div className="rail-links">
        {navItems.map(item => (
          <a key={item.number} href={item.href} className={activeSection === item.href.slice(1) ? 'active' : ''} aria-label={item.label} title={item.label}>
            <span>{item.number}</span><b>{item.label}</b>
          </a>
        ))}
      </div>
      <span className="rail-line" />
      <a href={whatsappLink} target="_blank" rel="noreferrer" className="rail-availability"><span /> LET'S TALK</a>
    </aside>
  </>);
}
