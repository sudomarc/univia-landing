import React from "react";

interface Step {
  id: string;
  title: string;
  description: string;
}

const steps: readonly Step[] = [
  { id: "configure", title: "Etablissement configure", description: "L'administration definit les parametres de l'etablissement, les roles utilisateurs et les modules actifs selon la soucription." },
  { id: "organize", title: "Equipes organisent", description: "Scolarite, formation, niveaux, groupes, cours et dossiers etudiants sont structures dans le systeme." },
  { id: "manage", title: "Etudiants gèrent", description: "Profils etudiants suivis, presences enregistrees et operations financieres prises en charge." },
  { id: "track", title: "Direction consulte", description: " tableaux de bord et exports offrent une vision globale des activites academiques, administratives et financieres." },
] as const;

function HowItWorksInner(): React.ReactElement {
  return (
    <section id="how-it-works" className="section section--white" aria-labelledby="how-it-works-heading">
      <div className="section-inner">
        <div className="section-heading">
          <p className="section-label">Le parcours</p>
          <h2 id="how-it-works-heading">Du parametrage a la visibilite, sans detour.</h2>
        </div>

        <p>
          Un processus structuré pour les equipes administratives, la direction qui suit
          l’activité de l’établissement.
        </p>

        <div className="steps-grid">
          {steps.map((step) => (
            <article className="step-card" key={step.id}>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

HowItWorksInner.displayName = "HowItWorks";

export default React.memo(HowItWorksInner);