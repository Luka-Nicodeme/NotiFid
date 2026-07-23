import { NavLink } from 'react-router-dom'
import './Footer.css'

function Footer() {
  return (
    <footer className="footer">
      <div className="footer__container">
        <p>© {new Date().getFullYear()} NotiFid. Tous droits réservés.</p>
        <nav aria-label="Liens légaux">
          <NavLink to="/mentions-legales">Mentions légales</NavLink>
          <NavLink to="/rgpd">Politique RGPD</NavLink>
          <NavLink to="/cgv">CGV</NavLink>
        </nav>
      </div>
    </footer>
  )
}

export default Footer
