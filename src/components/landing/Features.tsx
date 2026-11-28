const featureGroups = [
  {
    category: "Pointage intelligent",
    features: [
      { title: "Identification par QR", description: "Lecture des cartes élèves depuis le navigateur ou l’application mobile." },
      { title: "Association au cours", description: "Prise en compte de la classe et du cours actif lors du pointage." },
      { title: "Validation du pointage", description: "Confirmation du résultat avant son enregistrement définitif." },
      { title: "Prévention des doublons", description: "Contrôle des scans répétés pour un même cours." },
    ],
  },
  {
    category: "Suivi des présences",
    features: [
      { title: "Vue par classe et cours", description: "Consultation des présents, absents et pointages enregistrés." },
      { title: "Historique par élève", description: "Retrouver les informations de présence selon la période." },
      { title: "Saisie et correction", description: "Gérer les ajustements selon les autorisations applicables." },
      { title: "Exports et impression", description: "Préparer des listes de présence et d’absence." },
    ],
  },
  {
    category: "Gestion de l’établissement",
    features: [
      { title: "Élèves et classes", description: "Centraliser les profils, niveaux, classes et informations associées." },
      { title: "Cours et enseignants", description: "Organiser les cours et les rattachements pédagogiques." },
      { title: "Scolarité", description: "Consulter les frais, règlements et situations par élève." },
      { title: "Comptabilité", description: "Suivre les recettes et dépenses enregistrées dans le système." },
    ],
  },
  {
    category: "Outils de pilotage",
    features: [
      { title: "Indicateurs de suivi", description: "Accéder à une vue d’ensemble des activités et présences." },
      { title: "Cartes QR", description: "Générer et réimprimer les cartes élèves depuis l’espace de gestion." },
      { title: "Filtres combinés", description: "Affiner les vues par date, classe, cours ou élève." },
      { title: "Gestion des accès", description: "Adapter l’accès aux outils selon les rôles configurés." },
    ],
  },
];

export default function Features() {
  return (
    <section id="fonctionnalites" className="section-space bg-white" aria-labelledby="features-title">
      <div className="section-container">
        <header className="section-header">
          <p className="section-kicker">Fonctionnalités</p>
          <h2 id="features-title" className="section-title">
            Les outils essentiels réunis au même endroit
          </h2>
          <p className="section-description">
            Du pointage quotidien au suivi administratif, UNIVIA rassemble les
            fonctions utiles à la gestion de l’établissement.
          </p>
        </header>

        <div className="section-grid-four">
          {featureGroups.map((group) => (
            <article className="feature-group" key={group.category}>
              <h3 className="feature-group-title">{group.category}</h3>
              <ul className="feature-list">
                {group.features.map((feature) => (
                  <li key={feature.title}>
                    <span className="feature-check" aria-hidden="true">✓</span>
                    <div>
                      <strong>{feature.title}</strong>
                      <p>{feature.description}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
