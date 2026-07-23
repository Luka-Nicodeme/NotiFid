import './PricingSection.css'
import { offers } from '../data/offers'

function PricingSection({ detailed = false }) {
  return (
    <section className="section" id="tarifs">
      <div className="section__container">
        <h2 className="section__title">Tarifs</h2>
        <p className="section__subtitle">
          Des offres pensées pour les besoins concrets des commerçants.
        </p>
        <div className="pricing-grid">
          {offers.map((offer) => (
            <article className="card pricing-card" key={offer.name}>
              <h3>{offer.name}</h3>
              <p className="pricing-card__price">
                {offer.price}
                <span>{offer.cadence}</span>
              </p>
              <div className="pricing-table" role="table" aria-label={`Détails offre ${offer.name}`}>
                {(detailed ? offer.fullDetails : offer.shortDetails).map((item) => (
                  <div className="pricing-table__row" role="row" key={item}>
                    <span className="pricing-table__status" aria-hidden="true">
                      ✓
                    </span>
                    <span className="pricing-table__label" role="cell">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default PricingSection
