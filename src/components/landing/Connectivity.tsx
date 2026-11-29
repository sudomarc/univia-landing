const syncSteps = [
  { number: "01", title: "Scan", detail: "La carte est lue." },
  { number: "02", title: "En attente", detail: "Le pointage est conservé localement." },
  { number: "03", title: "Synchronisation", detail: "Les éléments en attente sont transmis." },
  { number: "04", title: "Confirmation", detail: "Le serveur confirme le traitement." },
];

export default function Connectivity() {
  return (
    <section id="hors-ligne" className="section section--dark">
      <div className="section-inner">
        <div className="offline-layout">
          <div className="offline-copy">
            <p className="section-label section-label--light">Continuité de service</p>
            <h2>Une connexion irrégulière ne doit pas arrêter le pointage.</h2>
            <p>
              Le parcours hors ligne distingue les opérations conservées sur
              l’appareil de celles qui ont été confirmées par le serveur.
            </p>
            <div className="offline-note">
              <span className="offline-note-icon" aria-hidden="true">↻</span>
              <span>Les éléments en attente sont synchronisés lorsque le réseau revient.</span>
            </div>
          </div>

          <div className="sync-panel">
            <div className="sync-panel-heading">
              <span>ÉTATS DE SYNCHRONISATION</span>
              <span className="sync-indicator"><i /> Parcours illustratif</span>
            </div>
            <ol className="sync-list">
              {syncSteps.map((step) => (
                <li key={step.number}>
                  <span className="sync-step-number">{step.number}</span>
                  <span className="sync-step-copy">
                    <strong>{step.title}</strong>
                    <small>{step.detail}</small>
                  </span>
                  <span className="sync-arrow" aria-hidden="true">→</span>
                </li>
              ))}
            </ol>
            <p className="sync-disclaimer">
              Un pointage conservé localement n’est pas présenté comme confirmé
              avant la réponse du serveur.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
