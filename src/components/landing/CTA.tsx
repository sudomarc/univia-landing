import DynamicExplorerButton from "@/components/landing/DynamicExplorerButton";

export default function CTA() {
  return (
    <section id="decouvrir" className="cta-section">
      <div className="cta-inner">
        <div className="cta-orbit cta-orbit--one" aria-hidden="true" />
        <div className="cta-orbit cta-orbit--two" aria-hidden="true" />
        <p className="section-label section-label--light">Passez à l’étape suivante</p>
        <h2>Découvrez une autre façon de suivre les présences.</h2>
        <p>
          Explorez les interfaces UNIVIA et voyez comment le pointage QR peut
          s’intégrer au quotidien de votre établissement.
        </p>
        <div className="cta-actions">
          <DynamicExplorerButton />
          <a className="button button--on-dark" href="#fonctionnement">
            Revoir le fonctionnement
            <span aria-hidden="true">↑</span>
          </a>
        </div>
      </div>
    </section>
  );
}
