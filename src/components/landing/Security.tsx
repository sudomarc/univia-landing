const securityFeatures = [
  {
    title: "Authentification et sessions",
    description:
      "L’accès aux espaces de gestion est réservé aux utilisateurs authentifiés. Les sessions et leur durée doivent être administrées selon la configuration du service.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-7 w-7" aria-hidden="true">
        <rect x="4" y="10" width="16" height="11" rx="2" />
        <path d="M8 10V7a4 4 0 1 1 8 0v3M12 14v3" />
      </svg>
    ),
  },
  {
    title: "Accès selon les rôles",
    description:
      "Les interfaces et opérations disponibles dépendent du profil attribué à l’utilisateur et des autorisations associées.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-7 w-7" aria-hidden="true">
        <circle cx="9" cy="8" r="3" />
        <path d="M3 20v-1a6 6 0 0 1 12 0v1M16 8h5M18.5 5.5v5" />
      </svg>
    ),
  },
  {
    title: "Validation des pointages",
    description:
      "Le traitement des scans s’appuie sur le serveur pour vérifier le contexte du cours et limiter les enregistrements en double.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-7 w-7" aria-hidden="true">
        <path d="m5 12 4 4L19 6" />
        <path d="M20 12v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h9" />
      </svg>
    ),
  },
  {
    title: "Contrôle des accès aux données",
    description:
      "L’architecture s’appuie sur des mécanismes de contrôle d’accès au niveau de la base de données. Leur configuration doit rester vérifiée et maintenue.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-7 w-7" aria-hidden="true">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
      </svg>
    ),
  },
  {
    title: "Données limitées au besoin métier",
    description:
      "Le QR sert à retrouver un profil dans le système. Les informations personnelles détaillées ne sont pas destinées à être exposées directement dans le code.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-7 w-7" aria-hidden="true">
        <rect x="3" y="4" width="18" height="16" rx="2" />
        <path d="M8 9h8M8 13h5M8 17h8" />
      </svg>
    ),
  },
  {
    title: "Séparation des secrets",
    description:
      "Les clés sensibles doivent rester côté serveur et ne jamais être intégrées aux ressources publiques livrées au navigateur ou à l’application mobile.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-7 w-7" aria-hidden="true">
        <circle cx="8" cy="15" r="4" />
        <path d="m11 12 9-9M16 7l2 2M19 4l2 2" />
      </svg>
    ),
  },
];

export default function Security() {
  return (
    <section id="securite" className="section-space bg-white" aria-labelledby="security-title">
      <div className="section-container">
        <header className="section-header">
          <p className="section-kicker">Sécurité et accès</p>
          <h2 id="security-title" className="section-title">
            Une attention portée aux accès et aux données
          </h2>
          <p className="section-description">
            Les données scolaires demandent des règles d’accès explicites, une
            validation métier et une gestion rigoureuse des informations sensibles.
          </p>
        </header>

        <div className="section-grid">
          {securityFeatures.map((feature) => (
            <article className="surface-card card-content" key={feature.title}>
              <div className="card-icon">{feature.icon}</div>
              <h3 className="card-title">{feature.title}</h3>
              <p className="card-description">{feature.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
