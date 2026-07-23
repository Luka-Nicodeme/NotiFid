function SolutionsPage() {
  return (
    <section className="section">
      <div className="section__container page-content">
        <h1 className="section__title">Nos solutions</h1>
        <p className="section__subtitle">
          Exemple de contenu à personnaliser : cette page présente en détail
          votre proposition de valeur NotiFid.
        </p>

        <article className="card page-content__block">
          <h2>Pourquoi NotiFid ?</h2>
          <p>
            NotiFid remplace les cartes papier par des cartes digitales simples
            à distribuer, tout en offrant au commerçant une meilleure fidélité
            et des relances intelligentes.
          </p>
        </article>

        <article className="card page-content__block">
          <h2>Parcours commerçant</h2>
          <p>
            1) Création du programme, 2) distribution des cartes Wallet, 3)
            pilotage des campagnes et notifications GPS.
          </p>
        </article>

        <article className="card page-content__block">
          <h2>Comment modifier cette page</h2>
          <p>
            Modifie le texte directement dans le fichier
            <code> src/pages/SolutionsPage.jsx </code> en remplaçant les titres
            et paragraphes par ton contenu final.
          </p>
        </article>
      </div>
    </section>
  )
}

export default SolutionsPage
