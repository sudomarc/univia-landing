const connectivityFeatures = [
  {
    title: "Continuer le pointage hors ligne",
    description:
      "Lorsque la connexion est interrompue, les pointages peuvent être conservés localement dans une file d’attente persistante.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-7 w-7" aria-hidden="true">
        <path d="M2 2 22 22M8.5 8.5a6 6 0 0 1 7 0M5 12a10 10 0 0 1 3-2M19 12a10 10 0 0 0-3-2M12 20h.01" />
      </svg>
    ),
  },
  {
    title: "Identifier les pointages en attente",
    description:
      "Un pointage hors ligne reste indiqué comme en attente. Il ne doit pas être confondu avec une présence déjà confirmée par le serveur.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-7 w-7" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </svg>
    ),
  },
  {
    title: "Synchroniser au retour du réseau",
    description:
      "Lorsque la connexion revient, les éléments en attente peuvent être transmis au serveur pour traitement et confirmation.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-7 w-7" aria-hidden="true">
        <path d="M20 7v5h-5M4 17v-5h5" />
        <path d="M5.5 9A7 7 0 0 1 18 6l2 1M4 17l2 1a7 7 0 0 0 12.5-3" />
      </svg>
    ),
  },
  {
    title: "Confirmer côté serveur",
    description:
      "La confirmation définitive dépend de la réponse du serveur. Les états locaux et les états validés restent distincts.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-7 w-7" aria-hidden="true">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
  },
];

const syncSteps = [
  { label: "Scan", detail: "Lecture de la carte", tone: "primary" },
  { label: "En attente", detail: "Conservation locale", tone: "warning" },
  { label: "Synchronisation", detail: "Envoi au serveur", tone: "secondary" },
  { label: "Confirmation", detail: "Réponse du serveur", tone: "success" },
];

export default function Connectivity() {
  return (
    <section id="connectivite" className="section-space bg-bg" aria-labelledby="connectivity-title">
      <div className="section-container">
        <header className="section-header">
          <p className="section-kicker">Continuité de service</p>
          <h2 id="connectivity-title" className="section-title">
            Pensé pour les connexions irrégulières
          </h2>
          <p className="section-description">
            Le parcours hors ligne distingue clairement les pointages conservés
            sur l’appareil de ceux qui ont reçu une confirmation du serveur.
          </p>
        </header>

        <div className="section-grid-four">
          {connectivityFeatures.map((feature) => (
            <article className="surface-card card-content" key={feature.title}>
              <div className="card-icon">{feature.icon}</div>
              <h3 className="card-title">{feature.title}</h3>
              <p className="card-description">{feature.description}</p>
            </article>
          ))}
        </div>

        <div className="mt-10 rounded-2xl border border-line bg-white p-6 shadow-sm sm:p-8">
          <h3 className="mb-7 text-center text-lg font-bold text-ink">
            Les étapes de synchronisation
          </h3>
          <ol className="grid list-none gap-5 p-0 md:grid-cols-4">
            {syncSteps.map((step, index) => (
              <li className="relative flex flex-col items-center text-center" key={step.label}>
                <span
                  className={`mb-3 grid h-12 w-12 place-items-center rounded-xl text-sm font-extrabold text-white ${
                    step.tone === "primary" ? "bg-primary" :
                    step.tone === "warning" ? "bg-warn" :
                    step.tone === "secondary" ? "bg-secondary" : "bg-success"
                  }`}
                  aria-hidden="true"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <strong className="text-sm font-bold text-ink">{step.label}</strong>
                <span className="mt-1 text-xs text-ink-soft">{step.detail}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
