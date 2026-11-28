const audiences = [
  {
    title: "Fondateurs et responsables",
    description:
      "Une vue d’ensemble des activités, des présences et des informations utiles au pilotage de l’établissement.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-7 w-7" aria-hidden="true">
        <path d="M4 21v-2a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v2" />
        <circle cx="12" cy="7" r="4" />
      </svg>
    ),
  },
  {
    title: "Directions scolaires et universitaires",
    description:
      "Des outils pour suivre les classes, les cours, les absences et les cartes élèves au quotidien.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-7 w-7" aria-hidden="true">
        <path d="M3 21h18M5 21V7l7-4 7 4v14M9 10h.01M15 10h.01M9 14h.01M15 14h.01M10 21v-4h4v4" />
      </svg>
    ),
  },
  {
    title: "Agents de pointage",
    description:
      "Une interface de scan conçue pour identifier rapidement les cartes et suivre l’état des pointages.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-7 w-7" aria-hidden="true">
        <path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3" />
        <path d="M8 8h8v8H8z" />
      </svg>
    ),
  },
  {
    title: "Personnel administratif",
    description:
      "Un espace de gestion pour organiser les dossiers, classes, cours et opérations de suivi.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-7 w-7" aria-hidden="true">
        <rect x="3" y="4" width="18" height="16" rx="2" />
        <path d="M7 8h10M7 12h10M7 16h6" />
      </svg>
    ),
  },
  {
    title: "Comptables et responsables financiers",
    description:
      "Des vues dédiées au suivi des frais, des règlements et des mouvements financiers saisis.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-7 w-7" aria-hidden="true">
        <path d="M3 3v18h18M7 14l4-4 3 3 6-7" />
      </svg>
    ),
  },
  {
    title: "Équipes pédagogiques",
    description:
      "Des informations de présence structurées par cours, classe et élève pour faciliter le suivi.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-7 w-7" aria-hidden="true">
        <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z" />
        <path d="M8 7h8M8 11h8" />
      </svg>
    ),
  },
];

export default function TargetAudience() {
  return (
    <section id="pour-qui" className="section-space bg-white" aria-labelledby="audience-title">
      <div className="section-container">
        <header className="section-header">
          <p className="section-kicker">Publics concernés</p>
          <h2 id="audience-title" className="section-title">
            Des outils adaptés aux responsabilités de chacun
          </h2>
          <p className="section-description">
            UNIVIA s’adresse aux équipes qui organisent, administrent et suivent
            la vie quotidienne de l’établissement.
          </p>
        </header>

        <div className="section-grid">
          {audiences.map((audience) => (
            <article className="surface-card card-content" key={audience.title}>
              <div className="card-icon">{audience.icon}</div>
              <h3 className="card-title">{audience.title}</h3>
              <p className="card-description">{audience.description}</p>
            </article>
          ))}
        </div>

        <p className="mx-auto mt-10 max-w-3xl rounded-xl border border-line bg-bg px-5 py-4 text-sm leading-relaxed text-ink-soft">
          Les élèves utilisent leur carte QR comme support de pointage. Cette
          présentation ne décrit pas d’application autonome destinée aux élèves
          ou aux parents.
        </p>
      </div>
    </section>
  );
}
