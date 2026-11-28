const connectivityFeatures = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" className="w-7 h-7">
        <line x1="1" y1="1" x2="23" y2="23" />
        <path d="M16.72 11.06A10.94 10.94 0 0 1 19 12.55" />
        <path d="M5 12.55a10.94 10.94 0 0 1 5.17-2.39" />
        <path d="M10.71 5.05A16 16 0 0 1 22.58 9" />
        <path d="M1.42 9a15.91 15.91 0 0 1 4.7-2.88" />
        <path d="M8.53 16.11a6 6 0 0 1 6.95 0" />
        <line x1="12" y1="20" x2="12.01" y2="20" />
      </svg>
    ),
    title: "Pointage sans connexion",
    description:
      "Le scanner fonctionne pleinement hors ligne. Les pointages sont stockés localement dans une file persistante (IndexedDB) avec leur identifiant unique, l'heure locale et le contexte de cours.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" className="w-7 h-7">
        <circle cx="12" cy="12" r="10" />
        <path d="M12 6v6l4 2" />
      </svg>
    ),
    title: "État « EN ATTENTE » explicite",
    description:
      "Chaque pointage hors ligne reste identifié comme « EN ATTENTE » jusqu'à confirmation du serveur. Il n'est jamais affiché comme validé tant que la synchronisation n'a pas eu lieu.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" className="w-7 h-7">
        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
        <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
        <line x1="12" y1="22.08" x2="12" y2="12" />
      </svg>
    ),
    title: "Synchronisation automatique",
    description:
      "Dès le retour de la connexion, la file est envoyée au serveur. Le serveur répond pour chaque pointage : confirmé (ok), confirmé en doublon (déjà reçu), ou erreur (reste en file pour retentative).",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" className="w-7 h-7">
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <path d="M8 21h8M12 17v4" />
      </svg>
    ),
    title: "Confirmation serveur seul juge",
    description:
      "Seul le serveur valide définitivement une présence. Le statut passe de « EN ATTENTE » à « PRÉSENT » uniquement après la réponse positive du serveur. Aucun pointage local n'est considéré comme acquis.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" className="w-7 h-7">
        <circle cx="12" cy="12" r="3" />
        <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
      </svg>
    ),
    title: "Vérification toutes les 45s",
    description:
      "Le scanner et le dashboard vérifient périodiquement (toutes les 45 secondes) la connectivité, le contexte de cours actif et la file d'attente. Reprise automatique au retour en ligne ou au premier plan.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" className="w-7 h-7">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
    title: "Service Worker robuste",
    description:
      "Installation PWA tolérante aux échecs réseau (mise en cache individuelles). Navigation réseau d'abord, assets en stale-while-revalidate. Mises à jour livrées sans casser l'expérience hors ligne.",
  },
];

export default function Connectivity() {
  return (
    <section id="connectivite" className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-bg" aria-labelledby="connectivity-title">
      <div className="max-w-7xl mx-auto">
        <header className="flex flex-col items-center text-center max-w-3xl mx-auto mb-12 lg:mb-16 gap-4">
          <div className="flex items-center justify-center w-16 h-16 bg-warn-bg rounded-full text-warn" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-8 h-8">
              <path d="M1 1l22 22M1 23l22-22" />
              <path d="M16.72 11.06A10.94 10.94 0 0 1 19 12.55" />
              <path d="M5 12.55a10.94 10.94 0 0 1 5.17-2.39" />
              <path d="M10.71 5.05A16 16 0 0 1 22.58 9" />
              <path d="M1.42 9a15.91 15.91 0 0 1 4.7-2.88" />
              <path d="M8.53 16.11a6 6 0 0 1 6.95 0" />
              <line x1="12" y1="20" x2="12.01" y2="20" />
            </svg>
          </div>
          <p className="text-sm font-semibold uppercase tracking-wider text-primary">Fiabilité</p>
          <h2 id="connectivity-title" className="text-3xl sm:text-4xl font-bold leading-tight tracking-tight text-ink">
            Conçu pour les connexions instables
          </h2>
          <p className="text-lg leading-relaxed text-ink-soft">
            UNIVIA intègre nativement la gestion du hors ligne : aucun pointage n&apos;est perdu,
            l&apos;&eacute;tat d&apos;attente est transparent, la synchronisation est automatique.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12 lg:mb-16" role="list">
          {connectivityFeatures.map((feature, index) => (
            <article key={index} className="flex flex-col items-center text-center p-8 bg-surface border border-line rounded-xl hover:shadow-lg hover:border-line-soft transition-all duration-200 hover:-translate-y-0.5" role="listitem">
              <div className="flex items-center justify-center w-14 h-14 mb-6 bg-primary-soft rounded-xl text-primary" aria-hidden="true">
                {feature.icon}
              </div>
              <h3 className="mb-2 text-xl font-bold text-ink leading-snug">{feature.title}</h3>
              <p className="text-base leading-relaxed text-ink-soft">{feature.description}</p>
            </article>
          ))}
        </div>

        <div className="bg-surface border border-line rounded-xl p-8 md:p-12" aria-hidden="true">
          <h3 className="mb-8 text-xl font-bold text-ink text-center">Flux de synchronisation</h3>
          <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-8 flex-wrap">
            <div className="flex flex-col items-center text-center flex-1 min-w-[140px] max-w-[180px]">
              <div className="flex items-center justify-center w-14 h-14 mb-4 bg-primary rounded-xl text-white" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-7 h-7">
                  <path d="M3 16c0 1.1.9 2 2 2h14a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v8z" />
                  <path d="M7 12h10M7 16h6" />
                  <path d="M11 8v4" />
                </svg>
              </div>
              <span className="text-sm font-semibold text-ink">Scan hors ligne</span>
            </div>
            <div className="flex items-center justify-center w-8 h-8 md:w-12 md:h-12 text-ink-faint hidden md:flex">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-6 h-6">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </div>
            <div className="flex flex-col items-center text-center flex-1 min-w-[140px] max-w-[180px]">
              <div className="flex items-center justify-center w-14 h-14 mb-4 bg-warn rounded-xl text-white" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-7 h-7">
                  <line x1="12" y1="22" x2="12" y2="12" />
                  <path d="M5 12H19" />
                  <path d="M5 18H19" />
                  <path d="M5 6H19" />
                </svg>
              </div>
              <span className="text-sm font-semibold text-ink">File IndexedDB (EN ATTENTE)</span>
            </div>
            <div className="flex items-center justify-center w-8 h-8 md:w-12 md:h-12 text-ink-faint hidden md:flex">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-6 h-6">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </div>
            <div className="flex flex-col items-center text-center flex-1 min-w-[140px] max-w-[180px]">
              <div className="flex items-center justify-center w-14 h-14 mb-4 bg-secondary rounded-xl text-white" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-7 h-7">
                  <path d="M23 4v6h-6" />
                  <path d="M1 20v-6h6" />
                  <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" />
                </svg>
              </div>
              <span className="text-sm font-semibold text-ink">Retour réseau → Sync auto</span>
            </div>
            <div className="flex items-center justify-center w-8 h-8 md:w-12 md:h-12 text-ink-faint hidden md:flex">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-6 h-6">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </div>
            <div className="flex flex-col items-center text-center flex-1 min-w-[140px] max-w-[180px]">
              <div className="flex items-center justify-center w-14 h-14 mb-4 bg-success rounded-xl text-white" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-7 h-7">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                  <polyline points="22 4 12 14.01 9 11.01" />
                </svg>
              </div>
              <span className="text-sm font-semibold text-ink">Serveur confirme → PRÉSENT</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}