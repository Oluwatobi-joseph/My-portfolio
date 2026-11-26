import { socials } from './socials.js'

function Contacting() {
  return (
    <section className="card">
      <h2 className="section-title">Let's build something exceptional</h2>
      <p className="lead">
        I'm open to Frontend Developer roles, internships, and collaborations with startups and
        tech companies, remote or onsite. I build fast, responsive, user-friendly web experiences
        with React.
      </p>
      <p className="lead">
        Have an idea, a project, or just a design in your head? <strong>Let's turn it into
        something real.</strong> Whether it's a landing page for your business, a portfolio to show
        your work, or a full website or web app for your startup, I'll help you build it clean,
        fast, and beautiful.
      </p>
      <div className="connect" id="contact">
        <h3>Let's connect</h3>
        <p>I respond as fast as I can. Prefer WhatsApp? Use the direct link below.</p>
        <div className="links">
          {socials.map(({ label, href, Icon }) => (
            <a key={label} className="link-btn" href={href} target="_blank" rel="noopener noreferrer">
              <Icon aria-hidden="true" />
              {label}
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Contacting
