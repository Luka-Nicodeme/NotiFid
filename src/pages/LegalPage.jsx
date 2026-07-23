function LegalPage({ title, intro }) {
  return (
    <section className="section">
      <div className="section__container page-content">
        <h1 className="section__title">{title}</h1>
        <p className="section__subtitle">{intro}</p>

        <article className="card page-content__block">
          <h2>Section 1 — Informations générales</h2>
          <p>À compléter manuellement avec vos informations officielles.</p>
        </article>

        <article className="card page-content__block">
          <h2>Section 2 — Détails juridiques</h2>
          <p>
            Remplacez ce texte avec les mentions adaptées à votre activité
            (éditeur, hébergeur, politique de traitement, etc.).
          </p>
        </article>
      </div>
    </section>
  )
}

export default LegalPage
