import './ContactSection.css'

function ContactSection() {
  return (
    <section className="section" id="contact">
      <div className="section__container contact-section__container">
        <div className="contact-section__header">
          <h2 className="section__title">Contact & Devis</h2>
          <p className="section__subtitle">
            Décrivez votre commerce et nous revenons rapidement avec une
            proposition adaptée.
          </p>
        </div>
        <form className="card contact-form">
          <label htmlFor="nom">Nom</label>
          <input id="nom" name="nom" type="text" required />

          <label htmlFor="prenom">Prénom</label>
          <input id="prenom" name="prenom" type="text" required />

          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" required />

          <label htmlFor="telephone">Téléphone</label>
          <input id="telephone" name="telephone" type="tel" required />

          <button type="submit" className="button-primary">
            Envoyer ma demande
          </button>
        </form>
      </div>
    </section>
  )
}

export default ContactSection
