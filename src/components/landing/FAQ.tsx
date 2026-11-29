"use client";

import React from "react";

interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

const faqs: readonly FAQItem[] = [
  { id: "purpose", question: "À quoi sert UNIVIA ?", answer: "UNIVIA accompagne les établissements dans l’identification des élèves par carte QR, le pointage et la consultation des présences." },
  { id: "how-qr", question: "Comment fonctionne le pointage par QR code ?", answer: "Chaque carte est associée à un profil. L’agent lit le code depuis le scanner web ou l’application mobile, puis le système prépare le pointage dans le contexte prévu." },
  { id: "interfaces", question: "Quelles interfaces sont proposées ?", answer: "La solution comprend un espace de gestion web, un scanner PWA accessible depuis un navigateur compatible et une application mobile Android." },
  { id: "offline", question: "Que se passe-t-il lorsque la connexion Internet est interrompue ?", answer: "Le parcours hors ligne peut conserver les pointages en attente sur l’appareil. Ils sont transmis lorsque le réseau revient ; ils ne doivent pas être considérés comme confirmés avant la réponse du serveur." },
  { id: "modules", question: "Les modules de scolarité et de comptabilité sont-ils disponibles ?", answer: "Non. Ces espaces sont encore en préparation dans la version actuelle. Leur présence dans l’interface ne signifie pas que les fonctionnalités sont ouvertes ou utilisables." },
  { id: "access", question: "Qui peut accéder aux informations ?", answer: "Les accès sont organisés selon les rôles et les autorisations configurés pour l’établissement. Les opérations sensibles doivent être contrôlées côté serveur." },
] as const;

function FAQInner(): React.ReactElement {
  return (
    <section id="faq" className="section section--soft">
      <div className="section-inner faq-layout">
        <div className="faq-intro">
          <p className="section-label">Questions fréquentes</p>
          <h2>Les réponses essentielles, sans détour.</h2>
          <p>
            Vous souhaitez comprendre le fonctionnement de la plateforme avant
            de l’explorer ? Voici les points à connaître.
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
