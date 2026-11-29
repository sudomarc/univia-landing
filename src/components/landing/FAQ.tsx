import React from "react";

interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

const faqs: readonly FAQItem[] = [
  { id: "purpose", question: "A quoi sert UNIVIA ?", answer: "UNIVIA accompagne les etablissements dans la gestion academique administrative et financiere. La plateforme centralise le suivi des etudiants la gestion des formations des frais et des presences par carte QR." },
  { id: "how-qr", question: "Comment fonctionne le pointage par QR code ?", answer: "Chaque carte est associee a un profil. L'agent lit le code depuis le scanner web ou l'application mobile puis le systeme prepare le pointage dans le contexte prevu." },
  { id: "interfaces", question: "Quelles interfaces sont proposees ?", answer: "La solution comprend un espace de gestion web un scanner PWA accessible depuis un navigateur compatible et une application mobile Android pour le pointage." },
  { id: "offline", question: "Que se passe t il quand la connexion Internet est interrompue ?", answer: "Le parcours hors ligne peut conserver les pointages en attente sur l'appareil. Ils sont transmis quand le reseau revient ils ne doivent pas etre considers comme confirmes avant la reponse du serveur." },
  { id: "modules", question: "Les modules de scolarite et de comptabilite sont disponibles ?", answer: "Non. Ces espaces sont encore en preparation dans la version actuelle Leur presence dans l'interface ne signifie pas que les fonctionnalites sont ouvertes ou utilisables." },
  { id: "access", question: "Qui peut acceder aux informations ?", answer: "Les accès sont organisés selon les rôles et les autorisations configurés pour l'etablissement. Les opérations sensibles doivent être contrôlées côté serveur." },
  { id: "safety", question: "La plateforme stocke t elle des données personnelles ?", answer: "UNIVIA conserve les informations nécessaires au suivi scolaire et administratif dans le respect des protocoles de protection des données. Les accès sont cloisonnés par rôle." },
] as const;

function FAQInner(): React.ReactElement {
  return (
    <section id="faq" className="section section--soft">
      <div className="section-inner faq-layout">
        <div className="faq-intro">
          <p className="section-label">Questions frequentes</p>
          <h2>Les reponses essentielles, sans detour.</h2>
          <p>
            Vous souhaitez comprendre le fonctionnement de la plateforme avant
            de l&amp;apos;explorer ? Voici les points a connaître.
          </p>
        </div>

        <div className="faq-list">
          {faqs.map((faq, index) => (
            <details className="faq-item" key={faq.id} open={index === 0}>
              <summary>
                <span>{faq.question}</span>
                <span className="faq-icon" aria-hidden="true">+</span>
              </summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

FAQInner.displayName = "FAQ";

export default React.memo(FAQInner);