import React from "react";

interface FeatureCard {
  id: string;
  category: string;
  title: string;
  description: string;
  tags: readonly string[];
  style: string;
}

const featureCards: readonly FeatureCard[] = [
  {
    id: "academic",
    category: "GESTION ACADEMIQUE",
    title: "Pilotage des formations et des cursus",
    description:
      "Organisez les formations, niveaux, groupes et cours selon votre structure pédagogique. Centralisez les inscriptions et les suivis académiques.",
    tags: ["Formation", "Niveaux", "Groupes", "Cours", "Inscriptions"],
    style: "feature-card--primary",
  },
  {
    id: "financial",
    category: "GESTION FINANCIÈRE",
    title: "Suivi des frais et des règlements",
    description:
      "Gérez les frais de scolarité, les règlements partiels ou complets, les soldes et les historiques d'exports. Offrez une visibilité claire aux équipes financières.",
    tags: ["Frais", "Règlements", "Soldes", "Historique", "Exports"],
    style: "feature-card--light",
  },
  {
    id: "attendance",
    category: "GESTION DES PRÉSENCES",
    title: "Suivi des présences par carte QR",
    description:
      "Enregistrez et consultez les présences des étudiants via des cartes QR. Le pointage s'effectue depuis les outils web ou mobiles, avec suivi hors ligne et synchronisation.",
    tags: ["Cartes QR", "Pointage", "Historique", "Synchronisation"],
    style: "feature-card--dark",
  },
] as const;

function FeaturesInner(): React.ReactElement {
  return (
    <section id="features" className="section section--soft" aria-labelledby="features-heading">
      <div className="section-inner">
        <div className="section-heading">
          <p className="section-label">Ce que la plateforme apporte</p>
          <h2 id="features-heading">Moins de dispersion. Plus de visibilité.</h2>
          <p>
            UNIVIA met le focus sur la gestion académique, financière et le suivi
            des présences, pour aider les équipes à disposer d&amp;apos;une vision structurée
            des opérations universitaires.
          </p>
        </div>

        <div className="feature-grid">
          {featureCards.map((feature) => (
            <article className={`feature-card ${feature.style}`} key={feature.id} aria-labelledby={`feature-${feature.id}-title`}>
              <div className="feature-card-top">
                <span>{feature.category}</span>
              </div>
              <h3 id={`feature-${feature.id}-title`}>{feature.title}</h3>
              <p>{feature.description}</p>
              <ul>
                {feature.tags.map((tag, index) => <li key={`${feature.id}-${index}`}>{tag}</li>)}
              </ul>
            </article>
          ))}
        </div>

        <aside className="roadmap-note" role="status" aria-live="polite">
          <span className="roadmap-indicator" aria-hidden="true">+</span>
          <div>
            <strong>Des modules complémentaires sont en préparation.</strong>
            <p>
              Les espaces dédiés à la comptabilité générale avancée ou aux intégrations
              ne sont pas encore disponibles dans la version actuelle. Ils ne sont donc
              pas présentés ici comme des fonctionnalités livrées.
            </p>
          </div>
          <span className="roadmap-status">En préparation</span>
        </aside>
      </div>
    </section>
  );
}

FeaturesInner.displayName = "Features";

export default React.memo(FeaturesInner);