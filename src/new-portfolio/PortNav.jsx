import { useState, useEffect } from 'react'
import { FaBars, FaTimes } from 'react-icons/fa'
import { socials } from './socials.js'

function PortNav() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [])

  return (
    <header className="nav">
      <div className="nav-inner">
        <a href="#top" className="brand" onClick={close}>Tobi E. Finesse</a>
        <button
          className="menu-btn"
          aria-expanded={open}
          aria-controls="nav-panel"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <FaTimes /> : <FaBars />}
        </button>
        <nav id="nav-panel" className={`nav-panel${open ? ' is-open' : ''}`}>
          <a href="#about" onClick={close}>About</a>
          <a href="#contact" onClick={close}>Contact</a>
          <div className="icon-row">
            {socials.map(({ label, href, Icon }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}>
                <Icon />
              </a>
            ))}
          </div>
        </nav>
      </div>
    </header>
  )
}

export default PortNav
