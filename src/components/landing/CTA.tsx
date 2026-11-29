import React from "react";
import ExploreUniviaLink from "@/components/landing/DynamicExplorerButton";

function CTAInner(): React.ReactElement {
  return (
    <section id="discover" className="cta-section" aria-labelledby="cta-heading">
      <div className="cta-inner">
        <div className="cta-orbit cta-orbit--one" aria-hidden="true" />
        <div className="cta-orbit cta-orbit--two" aria-hidden="true" />
        <p className="section-label section-label--light">Découvrez la plateforme</p>
        <h2 id="cta-heading">Découvrez UNIVIA : une plateforme de gestion universitaire complète</h2>
        <p>
          UNIVIA centralise les opérations académiques, administratives et financières
          de votre établissement. Prenez rendez-vous pour une démonstration personnalisée.
        </p>
        <div className="cta-actions">
          <ExploreUniviaLink />
          <a className="button button--primary" href="#features">
            Voir les fonctionnalités
          </a>
        </div>
      </div>
    </section>
  );
}

CTAInner.displayName = "CTA";

export default React.memo(CTAInner);