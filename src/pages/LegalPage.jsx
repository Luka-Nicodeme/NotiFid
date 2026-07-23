function LegalPage({ title, type }) {
  // 1. Rendu spécifique pour les Conditions Générales de Vente (CGV)
  if (type === 'cgv' || title?.toLowerCase().includes('cgv')) {
    return (
      <section className="section">
        <div className="section__container page-content">
          <h1 className="section__title">{title || "Conditions Générales de Vente (CGV)"}</h1>
          <p className="section__subtitle">
            Applicables aux services SaaS de fidélisation digitale NotiFid.
          </p>

          <article className="card page-content__block">
            <h2>1. Objet & Prestations</h2>
            <p>
              NotiFid fournit une solution SaaS de création et de gestion de cartes de fidélité dématérialisées pour les commerçants. Une démonstration et une prévisualisation de la carte sont proposées sur devis avant toute souscription.
            </p>

            <hr style={{ margin: '1.5rem 0', opacity: 0.1 }} />

            <h2>2. Tarification & Absence d'Engagement</h2>
            <p>
              Les prix sont indiqués en Euros HT sur le devis validé par le Client. Sauf mention contraire, les abonnements sont souscrits <strong>sans engagement de durée</strong>. Le Service ne comporte pas de période d'essai gratuite.
            </p>

            <hr style={{ margin: '1.5rem 0', opacity: 0.1 }} />

            <h2>3. Modalités de Paiement</h2>
            <p>
              Les factures sont payables dès réception. En cas de défaut de paiement à l'échéance, NotiFid se réserve le droit de suspendre l'accès au service après notification.
            </p>

            <hr style={{ margin: '1.5rem 0', opacity: 0.1 }} />

            <h2>4. Disponibilité du Service (SLA)</h2>
            <p>
              NotiFid s'efforce de garantir un accès 24h/24 et 7j/7. Une interruption temporaire pour maintenance ou incident technique <strong>n'excédant pas 5 jours ouvrés consécutifs</strong> (hors week-ends et jours fériés) ne donne droit à aucune indemnisation.
            </p>

            <hr style={{ margin: '1.5rem 0', opacity: 0.1 }} />

            <h2>5. Responsabilité des Offres & Promotions</h2>
            <p>
              Le commerçant est le seul et unique responsable du paramétrage, de la valeur et de la délivrance des remises ou cadeaux associés aux cartes de fidélité. NotiFid agit uniquement comme support technique et décline toute responsabilité en cas de litige entre le commerçant et ses clients finaux.
            </p>

            <hr style={{ margin: '1.5rem 0', opacity: 0.1 }} />

            <h2>6. Propriété des Données Clients</h2>
            <p>
              Les données des clients finaux (emails, identifiants de cartes, points) sont la <strong>propriété exclusive du commerçant</strong>. NotiFid met à disposition un tableau de bord en direct et s'interdit toute revente ou exploitation autonome de ces données.
            </p>

            <hr style={{ margin: '1.5rem 0', opacity: 0.1 }} />

            <h2>7. Droit Applicable & Juridiction</h2>
            <p>
              Les présentes CGV sont soumises au droit français. Tout litige non résolu à l'amiable sera porté devant la compétence exclusive du <strong>Tribunal de Commerce de Lille</strong>.
            </p>
          </article>
        </div>
      </section>
    );
  }

  // 2. Rendu spécifique pour la Politique de Confidentialité (RGPD)
  if (type === 'rgpd' || title?.toLowerCase().includes('rgpd')) {
    return (
      <section className="section">
        <div className="section__container page-content">
          <h1 className="section__title">{title || "Politique de Confidentialité (RGPD)"}</h1>
          <p className="section__subtitle">
            Modalités de collecte, d'utilisation et de conservation des données personnelles sur NotiFid.
          </p>

          <article className="card page-content__block">
            <h2>1. Collecte et minimisation des données</h2>
            <p>
              NotiFid applique le principe de minimisation des données :
            </p>
            <ul>
              <li><strong>Utilisateurs de cartes de fidélité :</strong> Seule l'<strong>adresse email</strong> est demandée lors de la création de la carte digitale. Aucun nom, prénom, numéro de téléphone ou géolocalisation n'est exigé. Lors du scan de la carte en caisse, aucune donnée personnelle supplémentaire n'est collectée.</li>
              <li><strong>Commerçants clients :</strong> Nom, prénom, adresse email et informations professionnelles strictement nécessaires à la création du compte et à la facturation.</li>
            </ul>

            <hr style={{ margin: '1.5rem 0', opacity: 0.1 }} />

            <h2>2. Durée de conservation & Suppression</h2>
            <p>
              En cas d'inactivité prolongée (aucun scan en caisse, aucun cumul de points ni demande de récupération) pendant une durée consécutive de <strong>deux (2) ans</strong>, la carte de fidélité ainsi que l'ensemble des données associées sont <strong>automatiquement et définitivement supprimées</strong> de nos bases de données.
            </p>

            <hr style={{ margin: '1.5rem 0', opacity: 0.1 }} />

            <h2>3. Cookies & Mesure d'audience</h2>
            <p>
              Le site vitrine <code>www.notifid.fr</code> est susceptible d'utiliser des outils de mesure d'audience (notamment <strong>Google Analytics</strong>) afin d'analyser le trafic et d'améliorer l'expérience utilisateur. L'utilisation de ces cookies reste soumise au consentement préalable du visiteur.
            </p>

            <hr style={{ margin: '1.5rem 0', opacity: 0.1 }} />

            <h2>4. Exercice de vos droits</h2>
            <p>
              Conformément à la réglementation RGPD, toute personne dispose d'un droit d'accès, de rectification et de suppression des données la concernant. Pour toute demande, vous pouvez contacter notre responsable des données à l'adresse email : <strong>contact@notifid.fr</strong>.
            </p>
          </article>
        </div>
      </section>
    );
  }

  // 3. Rendu par défaut (Mentions Légales)
  return (
    <section className="section">
      <div className="section__container page-content">
        <h1 className="section__title">{title || "Mentions Légales"}</h1>
        <p className="section__subtitle">
          Informations légales relatives à l'édition et l'hébergement du site NotiFid.
        </p>

        <article className="card page-content__block">
          <h2>1. Éditeur du site</h2>
          <p>
            Le site internet <strong>NotiFid</strong> (accessible à l'adresse <code>www.notifid.fr</code>) est édité par :
          </p>
          <ul>
            <li><strong>Raison sociale :</strong> Notifid</li>
            <li><strong>Statut juridique :</strong> SAS</li>
            <li><strong>Siège social :</strong> [À compléter]</li>
            <li><strong>Numéro SIRET :</strong> En cours d'immatriculation</li>
            <li><strong>Adresse email :</strong> contact@notifid.fr</li>
            <li><strong>Directeur de la publication :</strong> Nicodeme Luka</li>
          </ul>

          <hr style={{ margin: '1.5rem 0', opacity: 0.1 }} />

          <h2>2. Hébergement du site</h2>
          <p>
            Le site est hébergé par la société <strong>Vercel Inc.</strong> :
          </p>
          <ul>
            <li><strong>Adresse :</strong> 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis</li>
            <li><strong>Site web :</strong> <a href="https://vercel.com" target="_blank" rel="noopener noreferrer">https://vercel.com</a></li>
          </ul>

          <hr style={{ margin: '1.5rem 0', opacity: 0.1 }} />

          <h2>3. Propriété intellectuelle</h2>
          <p>
            L'ensemble des marques, textes, graphismes, logos et technologies associés à NotiFid sont la propriété exclusive de l'éditeur, sauf mention contraire. Toute reproduction ou représentation, totale ou partielle, de ce site sans l'autorisation expresse de l'éditeur est interdite.
          </p>

          <hr style={{ margin: '1.5rem 0', opacity: 0.1 }} />

          <h2>4. Données personnelles & RGPD</h2>
          <p>
            Conformément au Règlement Général sur la Protection des Données (RGPD), vous disposez d'un droit d'accès, de rectification, de modification et de suppression des données qui vous concernent. Pour toute demande concernant vos données personnelles, vous pouvez nous contacter directement à l'adresse : <strong>contact@notifid.fr</strong>.
          </p>
        </article>
      </div>
    </section>
  )
}

export default LegalPage