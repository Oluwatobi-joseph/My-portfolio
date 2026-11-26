import './new-portfolio/portfolio.css'
import './index.css'
import PortNav from './new-portfolio/PortNav.jsx'
import Bio from './new-portfolio/Bio.jsx'
import Contacting from './new-portfolio/Contacting.jsx'

function App() {
  return (
    <>
      <PortNav />
      <main id="top">
        <Bio />
        <Contacting />
      </main>
      <footer className="footer">&copy; {new Date().getFullYear()} Tobi E. Finesse</footer>
    </>
  )
}

export default App
