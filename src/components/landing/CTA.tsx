import React from "react";
import ExploreUniviaLink from "@/components/landing/DynamicExplorerButton";

function CTAInner(): React.ReactElement {
  return (
    <section id="discover" className="cta-section" aria-labelledby="cta-heading">
      <div className="cta-inner">
        <div className="cta-orbit cta-orbit--one" aria-hidden="true" />
        <div className="cta-orbit cta-orbit--two" aria-hidden="true" />
        <p className="section-label section-label--light">Passez à l’étape suivante</p>
        <h2 id="cta-heading">Découvrez une autre façon de suivre les présences.</h2>
        <p>
          Explorez les interfaces UNIVIA et voyez comment le pointage QR peut
          s’intégrer au quotidien de votre établissement.
        </p>
        <div className="cta-actions">
          <ExploreUniviaLink />
          <a className="button button--on-dark" href="#how-it-works">
            Revoir le fonctionnement
            <span aria-hidden="true">↑</span>
          </a>
        </div>
      </div>
    </section>
  );
}

CTAInner.displayName = "CTA";

export default React.memo(CTAInner);
