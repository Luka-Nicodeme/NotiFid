import { Link } from 'react-router-dom'
import './SolutionsPage.css'

const limitations = [
  'Les cartes carton se perdent, s’abîment et ne créent aucun engagement digital.',
  'Les applications dédiées imposent un téléchargement souvent bloquant pour les clients.',
  'Sans relance intelligente, les commerces passent à côté de visites répétées.',
]

const pillars = [
  {
    title: 'Apple & Google Wallet',
    description:
      'Ajout instantané de la carte de fidélité sur smartphone, sans installation complexe.',
  },
  {
    title: 'Push sur écran verrouillé',
    description:
      'Vos offres et rappels apparaissent directement au bon moment, sans friction.',
  },
  {
    title: 'Relances géolocalisées',
    description:
      'Activez des notifications contextuelles quand vos clients passent près de votre commerce ou de 9 autres lieux de votre choix.',
  },
  {
    title: 'Base clients automatisée',
    description:
      'Centralisez les données utiles pour mieux piloter la fidélité et vos futures campagnes.',
  },
]

const comparisonRows = [
  {
    criteria: 'Facilité d’utilisation',
    notifid: 'Immédiat sur smartphone',
    carton: 'Simple mais limitée',
    app: 'Parcours long',
  },
  {
    criteria: 'Risque d’oubli',
    notifid: 'Faible (Wallet natif)',
    carton: 'Élevé',
    app: 'Moyen',
  },
  {
    criteria: 'Relance client',
    notifid: 'Push + géolocalisation',
    carton: 'Aucune',
    app: 'Rarement activée',
  },
  {
    criteria: 'Collecte de données',
    notifid: 'Automatisée et exploitable',
    carton: 'Quasi nulle',
    app: 'Partielle',
  },
]

function SolutionsPage() {
  return (
    <section className="section">
      <div className="section__container solutions-page">
        <header className="card solutions-hero">
          <h1 className="section__title">
            La fidélité digitale qui vit déjà sur le smartphone de vos clients.
          </h1>
          <p className="section__subtitle">
            Avec NotiFid, aucune application à télécharger : vos clients ajoutent
            simplement leur carte dans Apple Wallet ou Google Wallet.
          </p>
        </header>

        <article className="card">
          <h2>Avant NotiFid</h2>
          <ul className="solutions-limitations">
            {limitations.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>

        <article className="card">
          <h2>Les 4 piliers de notre solution</h2>
          <div className="solutions-pillars">
            {pillars.map((pillar) => (
              <section key={pillar.title} className="solutions-pillars__item">
                <h3>{pillar.title}</h3>
                <p>{pillar.description}</p>
              </section>
            ))}
          </div>
        </article>

        <article className="card">
          <h2>Comparatif rapide</h2>
          <div className="solutions-table-wrap">
            <table className="solutions-table">
              <thead>
                <tr>
                  <th>Critère</th>
                  <th>NotiFid</th>
                  <th>Carte carton</th>
                  <th>App dédiée</th>
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map((row) => (
                  <tr key={row.criteria}>
                    <td>{row.criteria}</td>
                    <td>{row.notifid}</td>
                    <td>{row.carton}</td>
                    <td>{row.app}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </article>

        <article className="card solutions-cta">
          <p>Prêt à booster la fréquentation de votre commerce ?</p>
          <Link to="/contact" className="button-primary">
            Parlons de votre projet
          </Link>
        </article>
      </div>
    </section>
  )
}

export default SolutionsPage
