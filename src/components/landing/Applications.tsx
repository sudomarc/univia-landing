const applications = [
  {
    number: "01",
    title: "Espace de gestion web",
    audience: "Direction et administration",
    description:
      "Un espace pour organiser les informations de l’établissement et consulter les données de présence.",
    features: ["Vue d’ensemble", "Élèves, classes et cours", "Consultation des présences"],
    visual: "app-visual--dashboard",
    symbol: "▦",
  },
  {
    number: "02",
    title: "Scanner PWA",
    audience: "Agents de pointage",
    description:
      "Une interface accessible depuis un navigateur compatible, utilisable sur les appareils disposant d’une caméra.",
    features: ["Lecture des cartes QR", "Parcours de scan", "État des pointages"],
    visual: "app-visual--scanner",
    symbol: "⌗",
  },
  {
    number: "03",
    title: "Application Android",
    audience: "Équipes mobiles",
    description:
      "Une application dédiée au pointage sur téléphone Android, complémentaire aux outils web.",
    features: ["Scan avec la caméra", "Interface mobile", "Synchronisation"],
    visual: "app-visual--mobile",
    symbol: "▯",
  },
];

export default function Applications() {
  return (
    <section id="applications" className="section section--white">
      <div className="section-inner">
        <div className="section-heading section-heading--split">
          <div>
            <p className="section-label">Un écosystème cohérent</p>
            <h2>Les bons outils, au bon endroit.</h2>
          </div>
          <p>
            Chaque interface accompagne un moment précis du parcours : gérer,
            scanner ou consulter depuis un appareil adapté.
          </p>
        </div>

        <div className="applications-grid">
          {applications.map((app) => (
            <article className="application-card" key={app.number}>
              <div className={"application-visual " + app.visual}>
                <div className="app-window">
                  <div className="app-window-top">
                    <span className="app-window-brand">UNIVIA</span>
                    <span className="app-window-dots" aria-hidden="true">•••</span>
                  </div>
                  <div className="app-window-content">
                    <span className="app-window-symbol" aria-hidden="true">{app.symbol}</span>
                    <span className="app-window-line app-window-line--long" />
                    <span className="app-window-line" />
                    <span className="app-window-line app-window-line--short" />
                    <div className="app-window-blocks">
                      <span />
                      <span />
                      <span />
                    </div>
                  </div>
                </div>
              </div>
              <div className="application-card-body">
                <div className="application-meta">
                  <span>{app.number} / APPLICATION</span>
                  <span>{app.audience}</span>
                </div>
                <h3>{app.title}</h3>
                <p>{app.description}</p>
                <ul>
                  {app.features.map((feature) => <li key={feature}>{feature}</li>)}
                </ul>
              </div>
            </article>
          ))}
        </div>

        <p className="application-footnote">
          Les représentations graphiques sont illustratives et ne constituent
          pas des captures d’écran de l’application en production.
        </p>
      </div>
    </section>
  );
}
