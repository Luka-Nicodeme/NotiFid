import { NavLink } from 'react-router-dom'
import './Navbar.css'
import logo from '../img/NotiFid_logo.png'

function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar__container">
        <div className="navbar__left">
          <NavLink to="/" className="navbar__brand" aria-label="Accueil NotiFid">
            <img src={logo} alt="Logo NotiFid" className="navbar__logo" />
          </NavLink>
          <a
            href="https://app.notifid.fr"
            className="navbar__login-link"
            target="_blank"
            rel="noreferrer"
          >
            Connexion Commerçant
          </a>
        </div>
        <nav className="navbar__sections" aria-label="Sections principales">
          <NavLink to="/">Accueil</NavLink>
          <NavLink to="/solutions">Solutions</NavLink>
          <NavLink to="/tarifs">Tarifs</NavLink>
          <NavLink to="/contact">Contact</NavLink>
        </nav>
      </div>
    </header>
  )
}

export default Navbar
