import React from "react";

interface Audience {
  id: string;
  title: string;
  description: string;
}

const audiences: readonly Audience[] = [
  {
    id: "direction",
    title: "Direction générale",
    description:
      "Garde une vue d'ensemble des activités et consulte les informations de présence, financières et académiques de l'établissement.",
  },
  {
    id: "scolarite",
    title: "Scolarité",
    description:
      "Gère les dossiers étudiants, les inscriptions administratives et pédagogiques, les niveaux, groupes et suivi des parcours.",
  },
  {
    id: "administration",
    title: "Administration",
    description:
      "Procède à la configuration de l'établissement, à la gestion des utilisateurs et des rôles, et veille au bon fonctionnement des espaces.",
  },
  {
    id: "finance",
    title: "Finance et comptabilité",
    description:
      "Suivi des frais de scolarité, des règlements, des soldes, des historiques et des exports comptables.",
  },
  {
    id: "enseignement",
    title: "Enseignants et chercheurs",
    description:
      "Accès aux listes de groupes, suivi des présences pour leurs cours et gestion des informations relatives à leur enseignement.",
  },
  {
    id: "etudiant",
    title: "Étudiants (portail futur)",
    description:
      "Accès à leur profil, suivi de leurs présences et consultation de leurs informations scolaires dans un portail dédié.",
  },
] as const;

function TargetAudienceInner(): React.ReactElement {
  return (
    <section id="audience" className="section section--soft" aria-labelledby="audience-heading">
      <div className="section-inner">
        <div className="section-heading">
          <p className="section-label">Pour les équipes</p>
          <h2 id="audience-heading">Une expérience alignée sur les responsabilités.</h2>
          <p>
            Chaque rôle intervient dans le parcours de gestion avec les informations
            et les outils utiles à sa mission.
          </p>
        </div>

        <ul className="audience-list" role="list">
          {audiences.map((audience) => (
            <li className="audience-item" key={audience.id}>
              <span className="audience-number">{audience.id === "direction" ? "01" : audience.id === "scolarite" ? "02" : audience.id === "administration" ? "03" : audience.id === "finance" ? "04" : audience.id === "enseignement" ? "05" : "06"}</span>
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