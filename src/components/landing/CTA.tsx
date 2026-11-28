import Link from "next/link";

export default function CTA() {
  return (
    <section id="decouvrir" className="section-space bg-bg" aria-labelledby="cta-title">
      <div className="section-container">
        <div className="cta-panel">
          <div className="mx-auto max-w-3xl text-center">
            <p className="section-kicker">UNIVIA</p>
            <h2 id="cta-title" className="section-title">
              Donnez plus de clarté au suivi des présences
            </h2>
            <p className="section-description">
              Découvrez les outils de pointage, de consultation et de gestion
              conçus pour accompagner les équipes de votre établissement.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Link href="#fonctionnalites" className="action-button border border-white bg-white text-primary hover:bg-surface-soft">
                Explorer les fonctionnalités
                <span aria-hidden="true">→</span>
              </Link>
              <Link href="#applications" className="action-button border border-white/40 bg-transparent text-white hover:bg-white/10">
                Voir les applications
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
