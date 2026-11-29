const featureCards = [
  {
    number: "01",
    category: "POINTAGE",
    title: "Identifier chaque élève simplement.",
    description:
      "La carte QR sert de lien entre l’élève et son profil. Le pointage s’effectue depuis les outils web ou mobiles prévus pour les agents.",
    tags: ["Cartes individuelles", "Lecture QR", "Historique de scan"],
    style: "feature-card--primary",
  },
  {
    number: "02",
    category: "SUIVI",
    title: "Retrouver les présences au bon niveau.",
    description:
      "Les informations sont organisées pour faciliter la consultation par élève, classe, cours et période.",
    tags: ["Présences", "Absences", "Filtres"],
    style: "feature-card--light",
  },
  {
    number: "03",
    category: "ORGANISATION",
    title: "Donner à chaque équipe une vue claire.",
    description:
      "Les espaces de gestion rassemblent les informations utiles à l’organisation quotidienne et s’articulent autour des rôles configurés.",
    tags: ["Établissement", "Équipes", "Accès par rôle"],
    style: "feature-card--dark",
  },
];

export default function Features() {
  return (
    <section id="fonctions" className="section section--soft">
      <div className="section-inner">
        <div className="section-heading">
          <p className="section-label">Ce que la plateforme apporte</p>
          <h2>Moins de dispersion. Plus de visibilité.</h2>
          <p>
            UNIVIA met l’accent sur le parcours de présence et les informations
            qui aident les équipes à suivre les activités de l’établissement.
          </p>
        </div>

        <div className="feature-grid">
          {featureCards.map((feature) => (
            <article className={"feature-card " + feature.style} key={feature.number}>
              <div className="feature-card-top">
                <span>{feature.category}</span>
                <span>{feature.number}</span>
              </div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
              <ul>
                {feature.tags.map((tag) => <li key={tag}>{tag}</li>)}
              </ul>
            </article>
          ))}
        </div>

        <aside className="roadmap-note">
          <span className="roadmap-indicator" aria-hidden="true">+</span>
          <div>
            <strong>Des modules complémentaires sont en préparation.</strong>
            <p>
              Les espaces dédiés à la scolarité et à la comptabilité ne sont pas
              encore disponibles dans la version actuelle. Ils ne sont donc pas
              présentés ici comme des fonctionnalités livrées.
            </p>
          </div>
          <span className="roadmap-status">En préparation</span>
        </aside>
      </div>
    </section>
  );
}
