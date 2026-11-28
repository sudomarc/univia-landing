const apps = [
  {
    id: "dashboard",
    name: "Dashboard Web",
    tagline: "Espace direction — gestion et consultation",
    description:
      "Interface complète pour la direction : indicateurs du jour, registres de présence par classe/cours, suivi des absences, gestion des élèves et des cours, génération des cartes QR, modules scolarité et comptabilité, exports et impressions.",
    features: [
      "Vue d'ensemble temps réel",
      "Registres avec filtres multiples",
      "Gestion élèves, cours, classes",
      "Cartes QR génération/impression",
      "Scolarité : frais, règlements, soldes",
      "Comptabilité : grand livre, dépenses",
      "Exports CSV & impressions dédiées",
      "Rôles ADMIN / DEV",
    ],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" className="w-6 h-6">
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <path d="M8 21h8M12 17v4" />
        <line x1="6" y1="9" x2="18" y2="9" />
        <line x1="6" y1="13" x2="18" y2="13" />
        <line x1="6" y1="17" x2="10" y2="17" />
      </svg>
    ),
    preview: (
      <div className="flex flex-col gap-3" aria-hidden="true">
        <div className="h-4 bg-line rounded-sm" />
        <div className="h-4 bg-line rounded-sm" />
        <div className="h-4 bg-line rounded-sm" />
        <div className="h-4 bg-line rounded-sm w-3/5" />
      </div>
    ),
  },
  {
    id: "scanner",
    name: "Scanner PWA",
    tagline: "Pointage en salle — navigateur & installable",
    description:
      "Progressive Web App installable depuis le navigateur. Utilise le décodage natif BarcodeDetector (Chrome/Android) sans librairie à télécharger. Fallback html5-qrcode à la demande. Caméra prioritaire, repères de cadrage, navigation inférieure (Accueil/Scanner/Historique). File hors ligne persistante (IndexedDB), synchronisation auto au retour réseau, vérification périodique 45s.",
    features: [
      "Installable (PWA)",
      "BarcodeDetector natif (0 Ko)",
      "Fallback html5-qrcode à la demande",
      "Repères de cadrage QR",
      "Navigation Accueil/Scanner/Historique",
      "File hors ligne IndexedDB",
      "Sync auto + vérification 45s",
      "État EN ATTENTE explicite",
    ],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" className="w-6 h-6">
        <path d="M3 16c0 1.1.9 2 2 2h14a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v8z" />
        <path d="M7 12h10M7 16h6" />
        <path d="M11 8v4" />
      </svg>
    ),
    preview: (
      <div className="flex flex-col items-center gap-4" aria-hidden="true">
        <div className="relative w-full aspect-square bg-[#1a1e24] rounded-xl">
          <svg viewBox="0 0 120 120" className="absolute inset-0 flex items-center justify-center w-40 h-40 mx-auto my-auto text-white/30">
            <path
              d="M20 20h30M20 20v30M70 20h-30M70 20v30M20 100h30M20 100v-30M70 100h-30M70 100v-30"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              fill="none"
            />
          </svg>
        </div>
        <div className="flex gap-2">
          <span className="w-2 h-2 rounded-full bg-line" />
          <span className="w-6 h-2 rounded-full bg-primary" />
          <span className="w-2 h-2 rounded-full bg-line" />
        </div>
      </div>
    ),
  },
  {
    id: "mobile",
    name: "Application Mobile",
    tagline: "Android natif — scan & sync différée",
    description:
      "Application React Native / Expo pour Android. Scan natif via caméra, même file hors ligne et logique de synchronisation que la PWA. Build APK via GitHub Actions (workflow build-apk.yml). Distribution via artefacts GitHub ou releases. Mêmes API, même base, même contrat de synchronisation.",
    features: [
      "React Native / Expo",
      "Scan caméra natif",
      "Même file hors ligne (IndexedDB)",
      "Sync au premier plan + 45s",
      "Build APK GitHub Actions",
      "Distribution artefacts/releases",
      "API & base partagées",
      "Même contrat de sync",
    ],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" className="w-6 h-6">
        <rect x="5" y="2" width="14" height="20" rx="2" />
        <path d="M12 18h.01" />
      </svg>
    ),
    preview: (
      <div className="flex flex-col items-center" aria-hidden="true">
        <div className="w-36 bg-surface-soft rounded-xl overflow-hidden">
          <div className="h-3 bg-primary" />
          <div className="p-3 space-y-2">
            <div className="h-3 bg-line rounded-sm" />
            <div className="h-3 bg-line rounded-sm" />
            <div className="h-3 bg-line rounded-sm w-1/2" />
          </div>
          <div className="flex justify-around p-3 border-t border-line">
            <span className="w-2 h-2 rounded-full bg-line" />
            <span className="w-6 h-2 rounded-full bg-primary" />
            <span className="w-2 h-2 rounded-full bg-line" />
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "qr",
    name: "Cartes QR Élèves",
    tagline: "Support physique — identification fiable",
    description:
      "Cartes PVC format carte de crédit ou badge. QR code unique par élève (identifiant non prévisible). Recto : nom, classe, établissement, QR. Verso : mode d'emploi, contact établissement. Génération par lot depuis le dashboard (PNG optimisés impression). Réimpression individuelle possible. Aucune donnée sensible dans le QR — le serveur valide code + cours + anti-doublon.",
    features: [
      "Format carte de crédit / badge",
      "QR unique non prévisible",
      "Recto : infos + QR, Verso : aide",
      "Génération par lot (dashboard)",
      "PNG optimisés impression",
      "Réimpression individuelle",
      "Aucune donnée sensible dans QR",
      "Validation serveur systématique",
    ],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" className="w-6 h-6">
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="M6 8h12M6 12h12M6 16h8" />
        <line x1="10" y1="4" x2="10" y2="4.01" strokeWidth="4" />
        <line x1="14" y1="4" x2="14" y2="4.01" strokeWidth="4" />
      </svg>
    ),
    preview: (
      <div className="flex flex-col items-center" aria-hidden="true">
        <div className="w-40 aspect-[1/1.6] bg-white rounded-xl p-5 space-y-3 shadow-sm border border-line flex flex-col">
          <div className="flex flex-col gap-1">
            <div className="h-4 bg-ink rounded-sm w-3/5" />
            <div className="h-3 bg-ink-soft rounded-sm w-2/5" />
          </div>
          <div className="flex-1 bg-line rounded-sm relative">
            <div className="absolute top-2 left-2 w-6 h-6 border-2 border-ink border-r-0 border-b-0" />
            <div className="absolute bottom-2 right-2 w-6 h-6 border-2 border-ink border-l-0 border-t-0" />
          </div>
          <div className="flex flex-col gap-1">
            <div className="h-2.5 bg-line rounded-sm" />
            <div className="h-2.5 bg-line rounded-sm w-1/2" />
          </div>
        </div>
      </div>
    ),
  },
];

export default function Applications() {
  return (
    <section id="applications" className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-surface" aria-labelledby="apps-title">
      <div className="max-w-7xl mx-auto">
        <header className="text-center max-w-3xl mx-auto mb-12 lg:mb-16">
          <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-primary">
            Applications
          </p>
          <h2 id="apps-title" className="mb-4 text-3xl sm:text-4xl font-bold leading-tight tracking-tight text-ink">
            Les surfaces d&apos;UNIVIA
          </h2>
          <p className="text-lg leading-relaxed text-ink-soft">
            Quatre composants complémentaires pour couvrir tout le cycle de présence :
            direction, agents, mobilité, support physique.
          </p>
        </header>

        <div className="space-y-8 md:grid md:grid-cols-2 gap-8" role="list">
          {apps.map((app) => (
            <article key={app.id} className="bg-bg border border-line rounded-xl overflow-hidden hover:shadow-lg hover:border-line-soft transition-all duration-200" role="listitem">
              <div className="md:hidden aspect-[16/10] bg-surface-soft border-b border-line flex items-center justify-center p-6 overflow-hidden">
                {app.preview}
              </div>
              <div className="flex md:flex-row">
                <div className="hidden md:block w-72 flex-shrink-0 bg-surface-soft border-r border-line flex items-center justify-center p-6 overflow-hidden">
                  {app.preview}
                </div>
                <div className="flex-1 p-6 md:p-8 flex flex-col gap-6">
                  <div className="flex items-center justify-center w-12 h-12 bg-primary-soft rounded-xl text-primary" aria-hidden="true">
                    {app.icon}
                  </div>
                  <div className="flex flex-col gap-1">
                    <h3 className="text-2xl font-bold text-ink">{app.name}</h3>
                    <p className="text-sm font-semibold text-primary">{app.tagline}</p>
                  </div>
                  <p className="text-base leading-relaxed text-ink-soft">{app.description}</p>
                  <ul className="list-none m-0 p-0 space-y-3">
                    {app.features.map((feature, fIndex) => (
                      <li key={fIndex} className="flex items-center gap-2 text-sm text-ink-soft">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="flex-shrink-0 w-4 h-4 text-success" aria-hidden="true">
                          <path d="M20 6L9 17l-5-5" />
                        </svg>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}