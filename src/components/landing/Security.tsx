const principles = [
  {
    number: "01",
    title: "Des accès organisés par rôle",
    description:
      "Les responsabilités et autorisations doivent guider l’accès aux espaces et aux opérations de gestion.",
  },
  {
    number: "02",
    title: "Des informations QR limitées",
    description:
      "Le code QR sert à retrouver un profil dans le système ; il n’a pas vocation à exposer les informations personnelles détaillées.",
  },
  {
    number: "03",
    title: "Des états clairement distingués",
    description:
      "Les pointages en attente de synchronisation doivent rester distincts des opérations confirmées par le serveur.",
  },
];

export default function Security() {
  return (
    <section id="securite" className="section section--white">
      <div className="section-inner security-layout">
        <div className="security-intro">
          <p className="section-label">Confiance et responsabilité</p>
          <h2>Les données scolaires méritent de la rigueur.</h2>
          <p>
            La gestion des présences implique des informations sensibles.
            UNIVIA met en avant des principes de séparation des accès, de
            minimisation des données et de clarté des statuts.
          </p>
        </div>

        <div className="security-principles">
          {principles.map((principle) => (
            <article key={principle.number}>
              <span>{principle.number}</span>
              <div>
                <h3>{principle.title}</h3>
                <p>{principle.description}</p>
              </div>
            </article>
          ))}
          <p className="security-disclaimer">
            La sécurité effective dépend de la configuration, des contrôles
            côté serveur et de la maintenance de l’environnement déployé.
          </p>
        </div>
      </div>
    </section>
  );
}
