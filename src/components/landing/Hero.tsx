import DynamicExplorerButton from "@/components/landing/DynamicExplorerButton";

export default function Hero() {
  return (
    <section id="accueil" className="hero">
      <div className="hero-glow" aria-hidden="true" />
      <div className="hero-inner">
        <div className="hero-copy">
          <p className="eyebrow">
            <span className="eyebrow-dot" aria-hidden="true" />
            Gestion des présences scolaires
          </p>
          <h1>
            Le suivi des présences,
            <span> enfin lisible.</span>
          </h1>
          <p className="hero-description">
            UNIVIA relie les cartes QR, le pointage des élèves et le suivi des
            présences dans un espace conçu pour les équipes des établissements.
          </p>
          <div className="hero-actions">
            <DynamicExplorerButton />
            <a className="button button--secondary" href="#fonctionnement">
              Voir comment ça marche
              <span aria-hidden="true">↓</span>
            </a>
          </div>
          <div className="hero-points" aria-label="Principaux usages">
            <span>Cartes QR</span>
            <span>Suivi des présences</span>
            <span>Web et Android</span>
          </div>
        </div>

        <div className="hero-product" aria-label="Aperçu illustratif de l'interface UNIVIA">
          <div className="product-window">
            <div className="product-window-bar">
              <div className="window-controls" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              <span className="window-address">app.univia · espace de gestion</span>
              <span className="window-menu" aria-hidden="true">•••</span>
            </div>

            <div className="product-layout">
              <aside className="product-sidebar" aria-hidden="true">
                <div className="sidebar-logo">U</div>
                <span className="sidebar-item is-active"><i>▦</i></span>
                <span className="sidebar-item"><i>▣</i></span>
                <span className="sidebar-item"><i>⌁</i></span>
                <span className="sidebar-item"><i>◷</i></span>
                <span className="sidebar-bottom">?</span>
              </aside>

              <div className="product-main">
                <div className="product-main-top">
                  <div>
                    <span className="preview-kicker">ESPACE DE GESTION</span>
                    <h2>Vue d’ensemble</h2>
                  </div>
                  <span className="preview-date">Aperçu illustratif</span>
                </div>

                <div className="preview-welcome">
                  <div>
                    <span>Bonjour, équipe de direction</span>
                    <strong>Le suivi, en un seul endroit.</strong>
                  </div>
                  <div className="preview-avatar" aria-hidden="true">U</div>
                </div>

                <div className="preview-tiles">
                  <article>
                    <span className="tile-icon tile-icon--blue" aria-hidden="true">▦</span>
                    <span>Élèves</span>
                    <strong>Profils</strong>
                    <small>Informations centralisées</small>
                  </article>
                  <article>
                    <span className="tile-icon tile-icon--green" aria-hidden="true">✓</span>
                    <span>Présences</span>
                    <strong>Suivi</strong>
                    <small>Par classe et par cours</small>
                  </article>
                  <article>
                    <span className="tile-icon tile-icon--amber" aria-hidden="true">⌗</span>
                    <span>Pointage</span>
                    <strong>QR code</strong>
                    <small>Lecture des cartes</small>
                  </article>
                </div>

                <div className="preview-activity">
                  <div className="activity-heading">
                    <strong>Parcours de suivi</strong>
                    <span>Illustration</span>
                  </div>
                  <div className="activity-row">
                    <span className="activity-symbol activity-symbol--blue">01</span>
                    <span><strong>Identifier</strong><small>Carte QR de l’élève</small></span>
                    <span className="activity-state">Scan</span>
                  </div>
                  <div className="activity-row">
                    <span className="activity-symbol activity-symbol--green">02</span>
                    <span><strong>Enregistrer</strong><small>Pointage du cours</small></span>
                    <span className="activity-state">Suivi</span>
                  </div>
                  <div className="activity-row">
                    <span className="activity-symbol activity-symbol--amber">03</span>
                    <span><strong>Consulter</strong><small>Historique des présences</small></span>
                    <span className="activity-state">Vue</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <p className="product-caption">
            Représentation de l’interface — aucune donnée réelle affichée.
          </p>
        </div>
      </div>
      <div className="hero-bottom-rule" aria-hidden="true" />
    </section>
  );
}
