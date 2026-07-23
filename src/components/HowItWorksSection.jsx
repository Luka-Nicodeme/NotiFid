import './HowItWorksSection.css'

const steps = [
  {
    title: 'Créez votre programme',
    description:
      'Configurez simplement votre carte de fidélité, vos récompenses et vos conditions d’attribution.',
  },
  {
    title: 'Distribuez en un clic',
    description:
      'Vos clients ajoutent leur carte directement dans Apple Wallet ou Google Wallet sans application complexe.',
  },
  {
    title: 'Activez les rappels GPS',
    description:
      'Relancez au bon moment les clients proches de votre boutique avec des notifications ciblées (disponible avec l’offre Pro / Boost).',
  },
]

function HowItWorksSection() {
  return (
    <section className="section" id="fonctionnement">
      <div className="section__container">
        <h2 className="section__title">Comment ça marche</h2>
        <p className="section__subtitle">
          Un parcours simple pour lancer votre fidélité en quelques minutes.
        </p>
        <div className="steps-grid">
          {steps.map((step, index) => (
            <article className="card step-card" key={step.title}>
              <span className="step-card__number">0{index + 1}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default HowItWorksSection
