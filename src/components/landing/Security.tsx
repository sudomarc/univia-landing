import React from "react";

interface SecurityPrinciple {
  id: string;
  number: string;
  title: string;
  description: string;
}

const principles: readonly SecurityPrinciple[] = [
  { id: "access-by-role", number: "01", title: "Des acces organise par role", description: "Les responsabilites et autorisations doivent guider l'acces aux espaces et aux operations de gestion." },
  { id: "qr-limited", number: "02", title: "Des informations QR limitees", description: "Le code QR sert a retrouver un profil dans le systeme ; il ne comporte pas vocation a exposer les informations personnelles detaillees." },
  { id: "clear-states", number: "03", title: "Des etats clairement distinguees", description: "Les operations en attente de synchronisation doivent rester distinctes des operations confirmees par le serveur." },
  { id: "data-minimization", number: "04", title: "Minimisation des donnees", description: "Seules les informations necessaires au fonctionnement de la plateforme sont colletees et conservees." },
] as const;

function SecurityInner(): React.ReactElement {
  return (
    <section id="security" className="section section--white" aria-labelledby="security-heading">
      <div className="section-inner security-layout">
        <div className="security-intro">
          <p className="section-label">Confiance et responsabilite</p>
          <h2 id="security-heading">Les donnees universitaires merent de la rigueur.</h2>
          <p>
            La gestion universitaire implique des informations sensibles.
            UNIVIA met en avant des principes de separation desacces, de minimisation
            des donnees et de clarete des statuts.
          </p>
        </div>

        <div className="security-principles">
          {principles.map((principle) => (
            <article key={principle.id} aria-labelledby={`principle-${principle.id}-title`}>
              <span>{principle.number}</span>
              <div>
                <h3 id={`principle-${principle.id}-title`}>{principle.title}</h3>
                <p>{principle.description}</p>
              </div>
            </article>
          ))}
          <p className="security-disclaimer">
            La securite effective depends de la configuration, des controles
            cote serveur et de la maintenance de l&apos;environnement déployé.
          </p>
        </div>
      </div>
    </section>
  );
}

SecurityInner.displayName = "Security";

export default React.memo(SecurityInner);