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
            Gestion des établissements
          </p>
          <h1>
            Pilotez votre établissement universitaire depuis une seule plateforme.
          </h1>
          <p className="hero-description">
            UNIVIA centralise les opérations académiques, administratives et financières
            essentielles de votre établissement, tout en simplifiant le suivi des étudiants
            et des activités universitaires.
          </p>
          <div className="hero-actions">
            <ExploreUniviaLink />
            <a className="button button--primary" href="#features">
              Découvrir la plateforme
            </a>
          </div>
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
                  <li className="sidebar-item is-active">
                    <span aria-hidden="true">▦</span>
                    <span className="sr-only">Gestion administrative</span>
                  </li>
                  <li className="sidebar-item">
                    <span aria-hidden="true">▣</span>
                    <span className="sr-only">Formation et cours</span>
                  </li>
                  <li className="sidebar-item">
                    <span aria-hidden="true">⌁</span>
                    <span className="sr-only">Financement</span>
                  </li>
                  <li className="sidebar-item">
                    <span aria-hidden="true">◷</span>
                    <span className="sr-only">Présences</span>
                  </li>
                  <li className="sidebar-item">
                    <span aria-hidden="true">§</span>
                    <span className="sr-only">Rapports</span>
                  </li>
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
                    <span>Bienvenue, direction</span>
                    <strong>Tout gérer en un seul endroit.</strong>
                  </div>
                  <div className="preview-avatar" aria-hidden="true">U</div>
                </div>

                <ul className="preview-tiles" role="list">
                  <li>
                    <article>
                      <span className="tile-icon tile-icon--blue" aria-hidden="true">▦</span>
                      <span>Administration</span>
                      <strong>Établissement</strong>
                      <small>Configuration et paramètres</small>
                    </article>
                  </li>
                  <li>
                    <article>
                      <span className="tile-icon tile-icon--green" aria-hidden="true">✓</span>
                      <span>Formation</span>
                      <strong>Programmes et cours</strong>
                      <small>Organisation pédagogique</small>
                    </article>
                  </li>
                  <li>
                    <article>
                      <span className="tile-icon tile-icon--amber" aria-hidden="true">⌗</span>
                      <span>Finance</span>
                      <strong>Frais et règlements</strong>
                      <small>Suivi des paiements</small>
                    </article>
                  </li>
                  <li>
                    <article>
                      <span className="tile-icon tile-icon--teal" aria-hidden="true">⟳</span>
                      <span>Présences</span>
                      <strong>Cartes QR</strong>
                      <small>Pointage et suivi</small>
                    </article>
                  </li>
                </ul>

                <ol className="preview-activity">
                  <li className="activity-heading">
                    <strong>Un workflow complet</strong>
                    <span>Illustration</span>
                  </li>
                  <li className="activity-row">
                    <span className="activity-symbol activity-symbol--blue">01</span>
                    <span>
                      <strong>Configurer</strong>
                      <small>État établissement</small>
                    </span>
                    <span className="activity-state">Initial</span>
                  </li>
                  <li className="activity-row">
                    <span className="activity-symbol activity-symbol--green">02</span>
                    <span>
                      <strong>Organiser</strong>
                      <small>Données académiques</small>
                    </span>
                    <span className="activity-state">Actif</span>
                  </li>
                  <li className="activity-row">
                    <span className="activity-symbol activity--amber">03</span>
                    <span>
                      <strong>Enregistrer</strong>
                      <small>Presences et frais</small>
                    </span>
                    <span className="activity-state">En cours</span>
                  </li>
                  <li className="activity-row">
                    <span className="activity-symbol activity-symbol--teal">04</span>
                    <span>
                      <strong>Consulter</strong>
                      <small>Rapports et données</small>
                    </span>
                    <span className="activity-state">Disponible</span>
                  </li>
                </ol>
              </div>
            </div>

            <figcaption className="product-caption">
              Représentation de l&amp;apos;interface — aucune donnée réelle affichée.
            </figcaption>
          </div>
        </figure>
      </div>
    </section>
  );
}

HeroInner.displayName = "Hero";

export default React.memo(HeroInner);