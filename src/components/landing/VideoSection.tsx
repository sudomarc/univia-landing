import Link from "next/link";

export default function VideoSection() {
  return (
    <section id="videos" className="section-space bg-white" aria-labelledby="videos-title">
      <div className="section-container">
        <header className="section-header">
          <p className="section-kicker">Démonstration</p>
          <h2 id="videos-title" className="section-title">
            Découvrez les outils qui composent UNIVIA
          </h2>
          <p className="section-description">
            Explorez les principales interfaces et comprenez comment elles
            s’intègrent dans le parcours de suivi des présences.
          </p>
        </header>

        <div className="video-placeholder">
          <span className="video-placeholder-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth="1.7">
              <rect x="3" y="5" width="18" height="14" rx="2" />
              <path d="m10 9 5 3-5 3z" fill="currentColor" stroke="none" />
            </svg>
          </span>
          <div>
            <h3 className="mb-2 text-lg font-bold text-ink">Les vidéos de présentation arrivent prochainement</h3>
            <p>
              Les fichiers vidéo ne sont pas encore publiés dans ce dépôt.
              En attendant, consultez la présentation des applications et de leurs usages.
            </p>
          </div>
          <Link href="#applications" className="action-button action-button-secondary">
            Voir les applications
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
