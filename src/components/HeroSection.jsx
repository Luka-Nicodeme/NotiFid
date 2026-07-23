import { Link } from 'react-router-dom'
import './HeroSection.css'

function HeroSection() {
  return (
    <section className="section hero-section">
      <div className="section__container hero-section__container">
        <div className="hero-section__content">
          <span className="hero-section__badge">
            Fidélité digitale pour commerces de proximité
          </span>
          <h1 className="hero-section__title">
            Transformez vos cartes papier en expérience client intelligente.
          </h1>
          <p className="hero-section__description">
            NotiFid aide les commerçants à fidéliser plus efficacement grâce
            aux cartes Apple/Google Wallet et aux notifications géolocalisées.
          </p>
          <Link to="/contact" className="button-primary">
            Demander une démo
          </Link>
        </div>

        <div className="hero-panel card" aria-hidden="true">
          <p className="hero-panel__tag">Simulation d’impact</p>
          <div className="hero-panel__metric">
            <span>+20%</span>
            <p>retours clients après relances ciblées</p>
          </div>
          <div className="hero-panel__metric">
            <span>3x</span>
            <p>plus de scans de cartes en boutique</p>
          </div>
          <div className="hero-panel__orb"></div>
        </div>
      </div>
    </section>
  )
}

export default HeroSection
