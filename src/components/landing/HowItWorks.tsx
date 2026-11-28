const steps = [
  {
    number: "01",
    title: "Une carte QR par élève",
    description:
      "Chaque élève reçoit une carte avec un code QR associé à son profil dans le système. La carte sert de support d’identification au moment du pointage.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true" className="h-7 w-7">
        <rect x="2.5" y="4" width="19" height="16" rx="2" />
        <path d="M6 8h5M6 12h12M6 16h8" />
        <path d="M15.5 7.5h2v2h-2z" />
      </svg>
    ),
  },
  {
    number: "02",
    title: "Un scan au moment du cours",
    description:
      "L’agent utilise le scanner pour lire le QR code. Le système retrouve le profil de l’élève et le contexte du cours afin de préparer l’enregistrement.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true" className="h-7 w-7">
        <path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3" />
        <path d="M8 8h8v8H8zM10 10h4v4h-4z" />
      </svg>
    ),
  },
  {
    number: "03",
    title: "Un suivi centralisé",
    description:
      "La direction consulte les présences et les absences par classe, cours ou élève, puis prépare les listes et exports nécessaires au suivi de l’établissement.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true" className="h-7 w-7">
        <path d="m5 12 4 4L19 6" />
        <path d="M20 12v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h9" />
      </svg>
    ),
  },
];

export default function HowItWorks() {
  return (
    <section id="comment-ca-marche" className="section-space bg-bg" aria-labelledby="how-title">
      <div className="section-container">
        <header className="section-header">
          <p className="section-kicker">Fonctionnement</p>
          <h2 id="how-title" className="section-title">
            Un processus clair, de la carte au suivi
          </h2>
          <p className="section-description">
            Un parcours simple pour enregistrer les présences et rendre les
            informations accessibles aux équipes de l’établissement.
          </p>
        </header>

        <div className="section-grid">
          {steps.map((step) => (
            <article key={step.number} className="surface-card card-content">
              <div className="mb-5 flex items-center justify-between">
                <span className="text-sm font-extrabold tracking-[0.12em] text-secondary">
                  {step.number}
                </span>
                <span className="card-icon mb-0">{step.icon}</span>
              </div>
              <h3 className="card-title">{step.title}</h3>
              <p className="card-description">{step.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
