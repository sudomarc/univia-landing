import React from "react";

interface Step {
  id: string;
  number: string;
  title: string;
  description: string;
  detail: string;
}

const steps: readonly Step[] = [
  {
    id: "distribute",
    number: "01",
    title: "Distribuer les cartes QR",
    description:
      "Chaque élève dispose d’une carte associée à son profil. Le code sert de support d’identification lors du pointage.",
    detail: "Une carte · Un profil",
  },
  {
    id: "scan",
    number: "02",
    title: "Scanner au bon moment",
    description:
      "L’agent lit la carte depuis le scanner web ou l’application Android et sélectionne le contexte du pointage.",
    detail: "Scanner web ou mobile",
  },
  {
    id: "track",
    number: "03",
    title: "Suivre les présences",
    description:
      "Les équipes consultent les informations enregistrées par élève, classe, cours ou période.",
    detail: "Une vue centralisée",
  },
] as const;

function HowItWorksInner(): React.ReactElement {
  return (
    <section id="how-it-works" className="section section--white" aria-labelledby="how-it-works-heading">
      <div className="section-inner">
        <div className="section-heading section-heading--split">
          <div>
            <p className="section-label">Le parcours</p>
            <h2 id="how-it-works-heading">Du scan à la visibilité, sans détour.</h2>
          </div>
          <p>
            Un processus compréhensible pour les agents sur le terrain et les
            responsables qui suivent l’activité de l’établissement.
          </p>
        </div>

        <div className="steps-grid">
          {steps.map((step, index) => (
            <article className="step-card" key={step.id}>
              <div className="step-card-top">
                <span className="step-number">{step.number}</span>
                {index < steps.length - 1 && <span className="step-line" aria-hidden="true" />}
              </div>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
              <span className="step-detail">{step.detail}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

HowItWorksInner.displayName = "HowItWorks";

export default React.memo(HowItWorksInner);
