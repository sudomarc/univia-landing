import Link from "next/link";

export default function Hero() {
  return (
    <section id="accueil" className="hero-section" aria-labelledby="hero-title">
      <div className="hero-grid">
        <div className="hero-copy">
          <p className="section-kicker">Gestion des présences scolaires</p>
          <h1 id="hero-title" className="hero-title">
            Le suivi des présences, <em>plus simple.</em>
          </h1>
          <p className="hero-description">
            UNIVIA accompagne les établissements dans le pointage par carte QR,
            le suivi des absences et la centralisation des informations utiles à
            leur organisation quotidienne.
          </p>
          <div className="hero-actions">
            <Link href="#applications" className="action-button action-button-primary">
              Découvrir les applications
              <span aria-hidden="true">→</span>
            </Link>
            <Link href="#fonctionnalites" className="action-button action-button-secondary">
              Voir les fonctionnalités
            </Link>
          </div>
          <div className="hero-note" aria-label="Principaux usages">
            <span>Cartes QR</span>
            <span>Suivi centralisé</span>
            <span>Mode hors ligne</span>
          </div>
        </div>

        <div
          className="hero-visual"
          role="img"
          aria-label="Illustration d'un tableau de bord de suivi des présences UNIVIA"
        >
          <div className="dashboard-window">
            <div className="dashboard-topbar">
              <div className="dashboard-brand">
                <span className="dashboard-dot" aria-hidden="true" />
                <span>UNIVIA · Direction</span>
              </div>
              <span className="dashboard-label">Aperçu illustratif</span>
            </div>
            <div className="dashboard-content">
              <div className="dashboard-welcome">
                <div>
                  <h2>Suivi des présences</h2>
                  <p>Vue d’ensemble de l’établissement</p>
                </div>
                <span className="dashboard-label">Exemple d’interface</span>
              </div>
              <div className="dashboard-cards">
                <div className="dashboard-stat">
                  <span>Effectifs</span>
                  <strong>Gestion des élèves</strong>
                </div>
                <div className="dashboard-stat">
                  <span>Présences</span>
                  <strong>Suivi par cours</strong>
                </div>
                <div className="dashboard-stat">
                  <span>Absences</span>
                  <strong>Historique consultable</strong>
                </div>
                <div className="dashboard-stat">
                  <span>Pointages</span>
                  <strong>Cartes QR</strong>
                </div>
              </div>
              <div className="dashboard-list">
                <div className="dashboard-list-heading">
                  <span>Activité</span>
                  <span>État</span>
                </div>
                <div className="dashboard-list-row">
                  <strong>Suivi des cours</strong>
                  <span className="dashboard-status">Consultation</span>
                </div>
                <div className="dashboard-list-row">
                  <strong>Pointage par QR</strong>
                  <span className="dashboard-status">Identification</span>
                </div>
                <div className="dashboard-list-row">
                  <strong>Synchronisation</strong>
                  <span className="dashboard-status">Après connexion</span>
                </div>
              </div>
              <p className="dashboard-footnote">
                Représentation visuelle — aucune donnée réelle affichée.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
