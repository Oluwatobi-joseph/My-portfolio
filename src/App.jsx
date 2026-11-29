import React, { useEffect, useState } from "react";
import { navItems } from "./data/projects";
import { Header, Sidebar } from "./Components/Navigation";
import Hero from "./Components/Hero";
import IntroStrip from "./Components/IntroStrip";
import About from "./Components/About";
import Portfolio from "./Components/Portfolio";
import Process from "./Components/Process";
import Education from "./Components/Education";
import Contact from "./Components/Contact";
import Footer from "./Components/Footer";
import "./styles.css"
import { MenuOverlay, ProjectModal } from "./Components/Overlays";

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [selectedProject, setSelectedProject] = useState(null);
  const whatsappLink = "https://wa.me/2348148688655?text=" + encodeURIComponent("Hello FAVOUR, I came across your portfolio and would love to discuss a project.");
  useEffect(() => {
    const sections = navItems.map(item => document.querySelector(item.href)).filter(Boolean);
    const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) setActiveSection(entry.target.id); }), { rootMargin: "-35% 0px -55% 0px", threshold: 0 });
    sections.forEach(section => observer.observe(section));
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    document.body.style.overflow = menuOpen || selectedProject !== null ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen, selectedProject]);
  const closeMenu = () => setMenuOpen(false);
  return (<>
    <div className="noise" aria-hidden="true" />
    <Header menuOpen={menuOpen} setMenuOpen={setMenuOpen} closeMenu={closeMenu} />
    <Sidebar activeSection={activeSection} whatsappLink={whatsappLink} />
    <main>
      <Hero /><IntroStrip /><About /><Portfolio onSelectProject={setSelectedProject} /><Process /><Education /><Contact whatsappLink={whatsappLink} />
    </main>
    <Footer whatsappLink={whatsappLink} />
    <MenuOverlay menuOpen={menuOpen} closeMenu={closeMenu} />
    <ProjectModal selectedProject={selectedProject} setSelectedProject={setSelectedProject} />
  </>);
}
