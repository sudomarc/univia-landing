const audiences = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" className="w-8 h-8">
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
        <circle cx="12" cy="7" r="4" />
      </svg>
    ),
    title: "Fondateurs & responsables d'établissements",
    description:
      "Vue d'ensemble stratégique : taux de présence global, alertes d'absentéisme, suivi budgétaire. Prenez des décisions éclairées avec des données fiables et exportables.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" className="w-8 h-8">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
      </svg>
    ),
    title: "Directions scolaires & universitaires",
    description:
      "Gestion quotidienne : planning des cours, consultation des présences par classe, corrections manuelles, génération des cartes QR, impression des listes d'absences.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" className="w-8 h-8">
        <path d="M3 16c0 1.1.9 2 2 2h14a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v8z" />
        <path d="M7 12h10M7 16h6" />
        <path d="M11 8v4" />
      </svg>
    ),
    title: "Agents de pointage",
    description:
      "Scanner PWA installable ou application mobile : scan rapide, confirmation visuelle, fonctionnement hors ligne avec file d'attente, synchronisation automatique au retour du réseau.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" className="w-8 h-8">
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <path d="M8 21h8M12 17v4" />
      </svg>
    ),
    title: "Personnel administratif",
    description:
      "Gestion des élèves et des cours, inscription, suivis des classes, saisie des présences, exports pour les rapports officiels et communications aux familles.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" className="w-8 h-8">
        <line x1="18" y1="20" x2="18" y2="10" />
        <line x1="12" y1="20" x2="12" y2="4" />
        <line x1="6" y1="20" x2="6" y2="14" />
      </svg>
    ),
    title: "Comptables & responsables financiers",
    description:
      "Module scolarité : frais attendus/réglés/soldes par élève, statuts de paiement. Module comptabilité : grand livre unifié, dépenses par catégorie, exports CSV pour la tenue des comptes.",
  },
];

export default function TargetAudience() {
  return (
    <section id="pour-qui" className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-surface" aria-labelledby="audience-title">
      <div className="max-w-7xl mx-auto">
        <header className="text-center max-w-3xl mx-auto mb-12 lg:mb-16">
          <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-primary">
            Publics concernés
          </p>
          <h2 id="audience-title" className="mb-4 text-3xl sm:text-4xl font-bold leading-tight tracking-tight text-ink">
            Pour qui est conçu UNIVIA ?
          </h2>
          <p className="text-lg leading-relaxed text-ink-soft">
            Chaque profil bénéficie d&apos;outils adaptés à ses responsabilités quotidiennes.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" role="list">
          {audiences.map((audience, index) => (
            <article key={index} className="flex flex-col items-center text-center p-8 bg-bg border border-line rounded-xl hover:shadow-lg hover:border-line-soft transition-all duration-200 hover:-translate-y-0.5" role="listitem">
              <div className="flex items-center justify-center w-16 h-16 mb-6 bg-primary-soft rounded-xl text-primary" aria-hidden="true">
                {audience.icon}
              </div>
              <h3 className="mb-4 text-xl font-bold text-ink leading-snug">{audience.title}</h3>
              <p className="text-base leading-relaxed text-ink-soft">{audience.description}</p>
            </article>
          ))}
        </div>

        <p className="mt-12 max-w-3xl mx-auto p-6 bg-warn-bg border border-warn rounded-xl text-sm leading-relaxed text-warn-ink text-left">
          <strong className="text-warn-ink">Note :</strong> UNIVIA ne propose pas d&apos;application destin&eacute;e aux &eacute;l&eacute;ves ni aux parents.
          Le syst&egrave;me est conçu pour les acteurs de l&apos;&eacute;tablissement (direction, agents, administration, comptabilit&eacute;).
          Les &eacute;l&eacute;ves pointent via leur carte QR physique uniquement.
        </p>
      </div>
    </section>
  );
}