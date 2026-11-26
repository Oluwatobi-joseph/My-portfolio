function bio() {
  return (
    <>
      <section className="card hero">
        <ul className="pills">
          <li>Frontend Developer</li>
          <li>Logistics, Finance, Payments</li>
          <li>React, JavaScript, Figma, GitHub</li>
        </ul>
        <h1>
          Tobi E. Finesse, <span>Frontend Developer</span>
        </h1>
        <p className="lead">
          I build fast, clean web apps and websites using React. I focus on interfaces that look
          good, feel smooth, and work well on any device, from landing pages and portfolios to
          fully developed web apps.
        </p>
        <a className="btn" href="#contact">Contact me</a>
        <div className="facts">
          <div>
            <h2>Production launches</h2>
            <p>4 web apps deployed.</p>
          </div>
          <div>
            <h2>Based in Edo State, Nigeria</h2>
            <p>Open to remote jobs and global work.</p>
          </div>
        </div>
      </section>

      <section className="card" id="about">
        <h2 className="section-title">About</h2>
        <p className="lead">
          I'm a frontend developer focused on building clean, responsive web apps and websites
          using React. I love turning ideas into real interfaces that are fast, easy to use, and
          look good on any device, from landing pages and portfolios to full interactive web apps.
        </p>
        <ul className="pills">
          <li>Edo State, Nigeria</li>
          <li>React, JavaScript, Figma, GitHub</li>
        </ul>
        <div className="grid-3">
          <article>
            <p className="label">Focus</p>
            <h3>Design-driven frontend</h3>
            <p>
              Clean layouts, responsive pages, and smooth user experiences. I use my eye for
              design from architecture to build React websites that are well structured, easy to
              navigate, and sharp on every screen.
            </p>
          </article>
          <article>
            <p className="label">Tooling</p>
            <h3>Built for building</h3>
            <p>React, JavaScript, HTML, CSS, Vite, Figma, SketchUp, AutoCAD.</p>
          </article>
          <article>
            <p className="label">Education</p>
            <h3>Ahmadu Bello University, Zaria</h3>
            <p>
              B.Sc. Architecture (undergraduate). Combining design, structure, and creativity with
              modern frontend development.
            </p>
          </article>
        </div>
      </section>
    </>
  )
}

export default bio
