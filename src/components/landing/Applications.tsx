import React from "react";

interface Application {
  id: string;
  number: string;
  title: string;
  audience: string;
  description: string;
  features: readonly string[];
  visual: string;
  symbol: string;
}

const APPLICATIONS: readonly Application[] = [
  {
    id: "dashboard",
    number: "01",
    title: "Espace de gestion web",
    audience: "Direction et administration",
    description:
      "Un espace centralisé pour organiser les informations de l'établissement, visualiser les données académiques et consulter les activités.",
    features: ["Vue d'ensemble", "Élèves, classes et cours", "Consultation des présences", "Tableaux de bord"],
    visual: "app-visual--dashboard",
    symbol: "▦",
  },
  {
    id: "finance",
    number: "02",
    title: "Module financier",
    audience: "Équipe finance",
    description:
      "Gestion des frais de scolarité, des règlements, des soldes et des historiques de paiement. Exports et suivi des engagements financiers.",
    features: ["Frais et règlements", "Soldes et historiques", "Exports comptables", "Partiels ou complets"],
    visual: "app-visual--finance",
    symbol: "₡",
  },
  {
    id: "pwa-scanner",
    number: "03",
    title: "Scanner PWA",
    audience: "Agents de pointage",
    description:
      "Une interface accessible depuis un navigateur compatible, utilisable sur les appareils disposant d'une caméra. Lecture des cartes QR et parcours de scan.",
    features: ["Lecture des cartes QR", "Parcours de scan", "État des pointages"],
    visual: "app-visual--scanner",
    symbol: "⌗",
  },
  {
    id: "android-app",
    number: "04",
    title: "Application Android",
    audience: "Équipes mobiles",
    description:
      "Une application dédiée au pointage sur téléphone Android, complémentaire aux outils web. Scan avec la caméra, interface mobile, synchronisation.",
    features: ["Scan avec la caméra", "Interface mobile", "Synchronisation"],
    visual: "app-visual--mobile",
    symbol: "▯",
  },
] as const;

function ApplicationsInner(): React.ReactElement {
  return (
    <section id="applications" className="section section--white" aria-labelledby="applications-heading">
      <div className="section-inner">
        <div className="section-heading section-heading--split">
          <div>
            <p className="section-label">Un écosystème cohérent</p>
            <h2 id="applications-heading">Les bons outils, au bon endroit.</h2>
          </div>
          <p>
            Chaque interface accompagne un moment précis du parcours : gérer, financer,
            scanner ou consulter depuis un appareil adapté.
          </p>
        </div>

        <div className="applications-grid">
          {APPLICATIONS.map((app) => (
            <article className="application-card" key={app.id} aria-labelledby={`app-${app.id}-title`}>
              <div className={`application-visual ${app.visual}`}>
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
                <h3 id={`app-${app.id}-title`}>{app.title}</h3>
                <p>{app.description}</p>
                <ul>
                  {app.features.map((feature, index) => <li key={`${app.id}-${index}`}>{feature}</li>)}
                </ul>
              </div>
            </article>
          ))}
        </div>

        <p className="application-footnote">
          Les representations graphiques sont illustratives et ne constituent pas
&apos; capture d&apos;ecran de l&apos;application en production.
        </p>
      </div>
    </section>
  );
}

ApplicationsInner.displayName = "Applications";

export default React.memo(ApplicationsInner);