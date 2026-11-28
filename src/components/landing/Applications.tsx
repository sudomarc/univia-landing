const apps = [
  {
    id: "dashboard",
    name: "Espace de gestion web",
    tagline: "Pour la direction et l’administration",
    description:
      "Une interface centralisée pour suivre les présences, gérer les élèves et les cours, consulter les informations de scolarité et préparer les exports.",
    features: [
      "Vue d’ensemble des activités",
      "Consultation des présences et absences",
      "Gestion des élèves, classes et cours",
      "Outils de scolarité et de comptabilité",
      "Génération et impression des cartes QR",
    ],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-6 w-6" aria-hidden="true">
        <rect x="2.5" y="3.5" width="19" height="14" rx="2" />
        <path d="M8 21h8M12 17.5V21M6 8h12M6 12h7" />
      </svg>
    ),
    preview: (
      <div className="w-full space-y-3" aria-hidden="true">
        <div className="flex items-center justify-between">
          <span className="h-2.5 w-24 rounded-full bg-primary/80" />
          <span className="h-6 w-6 rounded-md bg-primary-soft" />
        </div>
        <div className="grid grid-cols-2 gap-2">
          <span className="h-14 rounded-lg border border-line bg-white" />
          <span className="h-14 rounded-lg border border-line bg-white" />
        </div>
        <span className="block h-2.5 w-full rounded-full bg-line" />
        <span className="block h-2.5 w-4/5 rounded-full bg-line" />
        <span className="block h-2.5 w-3/5 rounded-full bg-line" />
      </div>
    ),
  },
  {
    id: "scanner",
    name: "Scanner PWA",
    tagline: "Pour les agents de pointage",
    description:
      "Un scanner accessible depuis un navigateur compatible et installable comme application web. Il accompagne le pointage en salle et la gestion des périodes sans connexion.",
    features: [
      "Accès depuis le navigateur",
      "Lecture des cartes QR avec la caméra",
      "État des pointages en attente",
      "Synchronisation au retour du réseau",
      "Consultation de l’historique de scan",
    ],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-6 w-6" aria-hidden="true">
        <path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3" />
        <path d="M8 8h8v8H8z" />
      </svg>
    ),
    preview: (
      <div className="mx-auto flex aspect-[4/3] w-4/5 max-w-52 items-center justify-center rounded-2xl bg-scan-bg p-5" aria-hidden="true">
        <div className="relative aspect-square w-full max-w-32 rounded-xl border border-white/20">
          <span className="absolute left-3 top-3 h-6 w-6 border-l-2 border-t-2 border-white/70" />
          <span className="absolute right-3 top-3 h-6 w-6 border-r-2 border-t-2 border-white/70" />
          <span className="absolute bottom-3 left-3 h-6 w-6 border-b-2 border-l-2 border-white/70" />
          <span className="absolute bottom-3 right-3 h-6 w-6 border-b-2 border-r-2 border-white/70" />
        </div>
      </div>
    ),
  },
  {
    id: "mobile",
    name: "Application mobile",
    tagline: "Pour le pointage sur Android",
    description:
      "Une application mobile pensée pour le scan des cartes et la continuité du pointage, avec un fonctionnement partagé avec les outils web.",
    features: [
      "Application Android",
      "Lecture QR avec la caméra du téléphone",
      "Prise en charge des périodes hors ligne",
      "Synchronisation lorsque le réseau revient",
      "Accès aux mêmes services de gestion",
    ],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-6 w-6" aria-hidden="true">
        <rect x="5" y="2" width="14" height="20" rx="2.2" />
        <path d="M10 18h4" />
      </svg>
    ),
    preview: (
      <div className="mx-auto w-28 rounded-[1.4rem] border-[5px] border-ink bg-white p-2 shadow-sm" aria-hidden="true">
        <div className="mb-3 h-1.5 w-8 rounded-full bg-line mx-auto" />
        <div className="space-y-2 rounded-lg bg-surface-soft p-2">
          <span className="block h-2 w-3/4 rounded-full bg-primary/70" />
          <span className="block h-2 w-full rounded-full bg-line" />
          <span className="block h-2 w-4/5 rounded-full bg-line" />
          <span className="block h-12 rounded-md bg-primary-soft" />
        </div>
        <div className="mx-auto mt-3 h-1.5 w-8 rounded-full bg-line" />
      </div>
    ),
  },
  {
    id: "qr",
    name: "Cartes QR élèves",
    tagline: "Le support physique du pointage",
    description:
      "Des cartes individuelles générées depuis l’espace de gestion. Le code QR permet de retrouver le profil de l’élève dans le système au moment du scan.",
    features: [
      "Code QR associé à un profil",
      "Génération des cartes par lot",
      "Impression et réimpression",
      "Support physique simple à distribuer",
      "Aucune information personnelle détaillée affichée dans cette illustration",
    ],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-6 w-6" aria-hidden="true">
        <rect x="2.5" y="4" width="19" height="16" rx="2" />
        <path d="M6 8h5M6 12h12M6 16h7" />
        <path d="M15.5 7.5h2v2h-2z" />
      </svg>
    ),
    preview: (
      <div className="mx-auto flex aspect-[1.6/1] w-4/5 max-w-56 flex-col justify-between rounded-xl border border-line bg-white p-4 shadow-sm" aria-hidden="true">
        <div className="flex items-center justify-between">
          <span className="h-2.5 w-20 rounded-full bg-primary/80" />
          <span className="h-5 w-5 rounded-sm bg-primary-soft" />
        </div>
        <div className="flex items-end justify-between">
          <div className="space-y-2">
            <span className="block h-2 w-16 rounded-full bg-line" />
            <span className="block h-2 w-12 rounded-full bg-line" />
          </div>
          <span className="h-10 w-10 border-4 border-ink/70" />
        </div>
      </div>
    ),
  },
];

export default function Applications() {
  return (
    <section id="applications" className="section-space bg-bg" aria-labelledby="apps-title">
      <div className="section-container">
        <header className="section-header">
          <p className="section-kicker">Écosystème</p>
          <h2 id="apps-title" className="section-title">
            Une solution, plusieurs outils complémentaires
          </h2>
          <p className="section-description">
            Les interfaces web et mobile accompagnent les différentes étapes
            du pointage et de la gestion quotidienne.
          </p>
        </header>

        <div className="section-grid">
          {apps.map((app) => (
            <article className="application-card" key={app.id}>
              <div className="flex min-h-44 items-center justify-center border-b border-line bg-surface-soft p-6">
                <div className="w-full max-w-56">{app.preview}</div>
              </div>
              <div className="application-card-body">
                <div className="card-icon">{app.icon}</div>
                <p className="mb-2 text-xs font-bold uppercase tracking-[0.1em] text-secondary">
                  {app.tagline}
                </p>
                <h3 className="card-title text-xl">{app.name}</h3>
                <p className="card-description">{app.description}</p>
                <ul className="application-list">
                  {app.features.map((feature) => <li key={feature}>{feature}</li>)}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
