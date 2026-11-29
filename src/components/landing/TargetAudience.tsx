const audiences = [
  {
    role: "01",
    title: "Direction",
    description:
      "Garder une vue d’ensemble des activités et consulter les informations de présence de l’établissement.",
  },
  {
    role: "02",
    title: "Agents de pointage",
    description:
      "Disposer d’un parcours de scan clair pour identifier les cartes et enregistrer les pointages.",
  },
  {
    role: "03",
    title: "Équipes pédagogiques",
    description:
      "Retrouver les informations utiles au suivi des présences par classe, cours et élève.",
  },
];

export default function TargetAudience() {
  return (
    <section id="publics" className="section section--soft">
      <div className="section-inner">
        <div className="section-heading">
          <p className="section-label">Pour les équipes</p>
          <h2>Une expérience alignée sur les responsabilités.</h2>
          <p>
            Chaque rôle intervient dans le parcours de présence avec les
            informations et les outils utiles à sa mission.
          </p>
        </div>

        <div className="audience-list">
          {audiences.map((audience) => (
            <article className="audience-item" key={audience.role}>
              <span className="audience-number">{audience.role}</span>
              <h3>{audience.title}</h3>
              <p>{audience.description}</p>
              <span className="audience-arrow" aria-hidden="true">↗</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
