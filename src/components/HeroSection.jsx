import './HeroSection.css'

function HeroSection() {
  return (
    <section className="section hero-section">
      <div className="section__container hero-section__container">
        <span className="hero-section__badge">
          Fidélité digitale pour commerces de proximité
        </span>
        <h1 className="hero-section__title">
          Transformez vos cartes papier en expérience client intelligente.
        </h1>
        <p className="hero-section__description">
          NotiFid aide les commerçants à fidéliser plus efficacement grâce aux
          cartes Apple/Google Wallet et aux notifications géolocalisées.
        </p>
        <a href="#contact" className="button-primary">
          Demander une démo
        </a>
      </div>
    </section>
  )
}

export default HeroSection
