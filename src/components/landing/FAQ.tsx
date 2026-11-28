"use client";

import { useState } from "react";

const faqs = [
  {
    question: "Comment fonctionne le pointage par QR code ?",
    answer:
      "Chaque élève dispose d’une carte associée à son profil. L’agent utilise le scanner pour lire le code. Le système identifie l’élève et le contexte du cours, puis prépare le pointage pour confirmation.",
  },
  {
    question: "Faut-il une connexion Internet en permanence ?",
    answer:
      "Le scanner prévoit un fonctionnement hors ligne. Les pointages non synchronisés restent identifiés comme étant en attente sur l’appareil, puis sont transmis lorsque la connexion revient. Ils ne doivent pas être considérés comme confirmés avant la réponse du serveur.",
  },
  {
    question: "Qui peut consulter les informations de présence ?",
    answer:
      "L’accès aux espaces de consultation dépend des comptes et des rôles configurés pour l’établissement. Les agents disposent d’un parcours de scan adapté à leur mission.",
  },
  {
    question: "Peut-on retrouver l’historique d’un élève ?",
    answer:
      "Les outils de gestion permettent de consulter les informations de présence selon différents critères, notamment l’élève, la classe, le cours et la période.",
  },
  {
    question: "UNIVIA convient-il à différents types d’établissements ?",
    answer:
      "Le modèle de gestion est pensé pour les structures scolaires et les établissements d’enseignement qui organisent leurs activités autour des élèves, des classes, des cours et des présences.",
  },
  {
    question: "Comment obtenir une démonstration ?",
    answer:
      "Les coordonnées de contact et les modalités de démonstration doivent être communiquées par l’équipe UNIVIA. Cette page présente actuellement les fonctionnalités et les interfaces de la solution.",
  },
  {
    question: "Comment les accès et les données sont-ils protégés ?",
    answer:
      "La solution prévoit une gestion des utilisateurs, des rôles et des contrôles côté serveur. La sécurité effective dépend également de la configuration et de la maintenance de l’environnement de production.",
  },
  {
    question: "Quelle est la différence entre le scanner PWA et l’application mobile ?",
    answer:
      "Le scanner PWA s’utilise depuis un navigateur compatible et peut être installé comme application web. L’application mobile est destinée aux appareils Android. Les deux outils accompagnent le pointage par QR.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (index: number) => {
    setOpenIndex((current) => (current === index ? null : index));
  };

  return (
    <section id="faq" className="section-space bg-bg" aria-labelledby="faq-title">
      <div className="section-container">
        <header className="section-header">
          <p className="section-kicker">Questions fréquentes</p>
          <h2 id="faq-title" className="section-title">
            Ce qu’il faut savoir sur UNIVIA
          </h2>
          <p className="section-description">
            Les réponses aux questions les plus courantes sur le pointage et
            les outils de gestion.
          </p>
        </header>

        <div className="mx-auto grid max-w-4xl gap-3">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            const triggerId = `faq-trigger-${index}`;
            const panelId = `faq-panel-${index}`;

            return (
              <article className="faq-item" key={faq.question}>
                <h3 className="m-0">
                  <button
                    id={triggerId}
                    type="button"
                    className="faq-trigger"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggle(index)}
                  >
                    <span>{faq.question}</span>
                    <svg
                      viewBox="0 0 24 24"
                      className={`faq-chevron h-5 w-5 ${isOpen ? "is-open" : ""}`}
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      aria-hidden="true"
                    >
                      <path d="m6 9 6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>
                </h3>
                <div
                  id={panelId}
                  className="faq-panel"
                  role="region"
                  aria-labelledby={triggerId}
                  hidden={!isOpen}
                >
                  {faq.answer}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
