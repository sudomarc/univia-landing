"use client";

import React from "react";

interface SyncStep {
  id: string;
  number: string;
  title: string;
  detail: string;
}

const syncSteps: readonly SyncStep[] = [
  { id: "scan", number: "01", title: "Scan", detail: "La carte est lue." },
  { id: "waiting", number: "02", title: "En attente", detail: "Le pointage est conserve localement." },
  { id: "sync", number: "03", title: "Synchronisation", detail: "Les elements en attente sont transmis." },
  { id: "confirm", number: "04", title: "Confirmation", detail: "Le serveur confirme le traitement." },
];

function ConnectivityInner(): React.ReactElement {
  return (
    <section id="connectivity" className="section section--dark" aria-labelledby="connectivity-heading">
      <div className="section-inner">
        <div className="offline-layout">
          <div className="offline-copy">
            <p className="section-label section-label--light">Continuite de service</p>
            <h2 id="connectivity-heading">Une connexion irrégulière ne doit pas arreter le pointage.</h2>
            <p>
              Le parcours hors ligne distingue les operations conservees sur
              l&amp;apos;appareil de celles qui ont ete confirmees par le serveur.
            </p>
            <div className="offline-note">
              <span className="offline-note-icon" aria-hidden="true">↻</span>
              <span>Les elements en attente sont synchronisés lorsque le réseau revient.</span>
            </div>
          </div>

          <div className="sync-panel">
            <div className="sync-panel-heading">
              <span>ETATS DE SYNCHRONISATION</span>
              <span className="sync-indicator"><span className="sync-indicator-icon" aria-hidden="true" /> Parcours illustratif</span>
            </div>
            <ol className="sync-list">
              {syncSteps.map((step) => (
                <li key={step.id}>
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
              Un pointage conserve localement n&amp;apos;est pas présenté comme confirme
              avant la réponse du serveur.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

ConnectivityInner.displayName = "Connectivity";

export default React.memo(ConnectivityInner);