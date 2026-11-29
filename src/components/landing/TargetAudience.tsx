import React from "react";

interface Audience {
  id: string;
  title: string;
  description: string;
}

const audiences: readonly Audience[] = [
  { id: "direction", title: "Direction", description: "Garder une vue d’ensemble des activités et consulter les informations de présence de l’établissement." },
  { id: "agents", title: "Agents de pointage", description: "Disposer d’un parcours de scan clair pour identifier les cartes et enregistrer les pointages." },
  { id: "pedagogique", title: "Équipes pédagogiques", description: "Retrouver les informations utiles au suivi des présences par classe, cours et élève." },
] as const;

function TargetAudienceInner(): React.ReactElement {
  return (
    <section id="audience" className="section section--soft" aria-labelledby="audience-heading">
      <div className="section-inner">
        <div className="section-heading">
          <p className="section-label">Pour les équipes</p>
          <h2 id="audience-heading">Une expérience alignée sur les responsabilités.</h2>
          <p>
            Chaque rôle intervient dans le parcours de présence avec les
            informations et les outils utiles à sa mission.
          </p>
        </div>

        <ul className="audience-list" role="list">
          {audiences.map((audience) => (
            <li className="audience-item" key={audience.id}>
              <span className="audience-number">{audience.id === "direction" ? "01" : audience.id === "agents" ? "02" : "03"}</span>
              <h3>{audience.title}</h3>
              <p>{audience.description}</p>
              <span className="audience-arrow" aria-hidden="true">↗</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

TargetAudienceInner.displayName = "TargetAudience";

export default React.memo(TargetAudienceInner);
