import React from "react";
import ExploreUniviaLink from "@/components/landing/DynamicExplorerButton";

function HeroInner(): React.ReactElement {
  return (
    <section id="home" className="hero">
      <div className="hero-glow" aria-hidden="true" />
      <div className="hero-inner">
        <div className="hero-copy">
          <p className="eyebrow">
            <span className="eyebrow-dot" aria-hidden="true" />
            Gestion des présences scolaires
          </p>
          <h1>
            Le suivi des présences, enfin lisible.
          </h1>
          <p className="hero-description">
            UNIVIA relie les cartes QR, le pointage des élèves et le suivi des
            présences dans un espace conçu pour les équipes des établissements.
          </p>
          <div className="hero-actions">
            <ExploreUniviaLink />
            <a className="button button--secondary" href="#how-it-works">
              Voir comment ça marche
              <span aria-hidden="true">↓</span>
            </a>
          </div>
          <ul className="hero-points" role="list" aria-label="Principaux usages">
            <li>Cartes QR</li>
            <li>Suivi des présences</li>
            <li>Web et Android</li>
          </ul>
        </div>

        <figure className="hero-product" aria-label="Aperçu illustratif de l'interface UNIVIA">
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
              <nav className="product-sidebar" aria-label="Navigation de l'interface">
                <div className="sidebar-logo">U</div>
                <ul role="list" className="sidebar-nav">
                  <li className="sidebar-item is-active"><span aria-hidden="true">▦</span> <span className="sr-only">Tableau de bord</span></li>
                  <li className="sidebar-item"><span aria-hidden="true">▣</span> <span className="sr-only">Élèves</span></li>
                  <li className="sidebar-item"><span aria-hidden="true">⌁</span> <span className="sr-only">Présences</span></li>
                  <li className="sidebar-item"><span aria-hidden="true">◷</span> <span className="sr-only">Paramètres</span></li>
                </ul>
                <span className="sidebar-bottom">?</span>
              </nav>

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

                <ul className="preview-tiles" role="list">
                  <li>
                    <article>
                      <span className="tile-icon tile-icon--blue" aria-hidden="true">▦</span>
                      <span>Élèves</span>
                      <strong>Profils</strong>
                      <small>Informations centralisées</small>
                    </article>
                  </li>
                  <li>
                    <article>
                      <span className="tile-icon tile-icon--green" aria-hidden="true">✓</span>
                      <span>Présences</span>
                      <strong>Suivi</strong>
                      <small>Par classe et par cours</small>
                    </article>
                  </li>
                  <li>
                    <article>
                      <span className="tile-icon tile-icon--amber" aria-hidden="true">⌗</span>
                      <span>Pointage</span>
                      <strong>QR code</strong>
                      <small>Lecture des cartes</small>
                    </article>
                  </li>
                </ul>

                <ol className="preview-activity">
                  <li className="activity-heading">
                    <strong>Parcours de suivi</strong>
                    <span>Illustration</span>
                  </li>
                  <li className="activity-row">
                    <span className="activity-symbol activity-symbol--blue">01</span>
                    <span><strong>Identifier</strong><small>Carte QR de l’élève</small></span>
                    <span className="activity-state">Scan</span>
                  </li>
                  <li className="activity-row">
                    <span className="activity-symbol activity-symbol--green">02</span>
                    <span><strong>Enregistrer</strong><small>Pointage du cours</small></span>
                    <span className="activity-state">Suivi</span>
                  </li>
                  <li className="activity-row">
                    <span className="activity-symbol activity-symbol--amber">03</span>
                    <span><strong>Consulter</strong><small>Historique des présences</small></span>
                    <span className="activity-state">Vue</span>
                  </li>
                </ol>
              </div>
            </div>
          </div>
          <figcaption className="product-caption">
            Représentation de l’interface — aucune donnée réelle affichée.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

HeroInner.displayName = "Hero";

export default React.memo(HeroInner);
