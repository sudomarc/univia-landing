"use client";

import { useState } from "react";

const faqs = [
  {
    question: "Comment fonctionne le pointage QR ?",
    answer:
      "Chaque élève possède une carte physique avec un code QR unique. L'agent de pointage utilise le scanner (PWA dans le navigateur ou application mobile Android) pour lire le QR. Le serveur identifie l'élève, détermine le cours actif selon sa classe et l'horaire, puis l'agent confirme le pointage. La présence est enregistrée avec horodatage précis (fuseau Conakry) et protection anti-doublon.",
  },
  {
    question: "Faut-il une connexion Internet permanente ?",
    answer:
      "Non. Le scanner fonctionne hors ligne. Les pointages sont stockés localement dans une file persistante (IndexedDB) avec l'état « EN ATTENTE ». Dès le retour de la connexion, la synchronisation s'effectue automatiquement. Le serveur confirme chaque pointage (ok, doublon, ou erreur). Un pointage hors ligne n'est jamais considéré comme validé tant que le serveur n'a pas répondu.",
  },
  {
    question: "Qui peut consulter les présences ?",
    answer:
      "Seuls les comptes authentifiés avec le rôle admin (direction, personnel administratif, comptables) ont accès au dashboard. Les agents de pointage accèdent uniquement à l'interface de scan. Les élèves et parents n'ont pas d'application dédiée — ils pointent uniquement via leur carte QR physique.",
  },
  {
    question: "Comment récupérer les statistiques de présence ?",
    answer:
      "Le dashboard propose des indicateurs en temps réel (effectif, présents, scans, cours prévus) et des vues filtrées par date, classe, cours et élève. Les exports CSV sont disponibles pour les présences, absences, frais de scolarité et comptabilité. L'impression directe des registres et listes d'absences est intégrée (mise en page dédiée).",
  },
  {
    question: "Peut-on utiliser UNIVIA dans différents types d'établissements ?",
    answer:
      "Oui. Le modèle de données prend en charge les niveaux : maternelle, primaire, collège, lycée, université. Les classes ont des options (sections, séries, parcours/année) et départements (université). Le système s'adapte aux écoles, collèges, lycées et établissements d'enseignement supérieur en Guinée.",
  },
  {
    question: "Comment obtenir une démonstration ?",
    answer:
      "Accédez à l'espace direction via la page de connexion. Un jeu de test 24/7 (classe [TEST UNIQUEMENT] VerifyCheck — disponibilité 24/7, 3 élèves fictifs, cours 00:00–23:59 tous les jours) est disponible après migration de la base. Ce jeu de test est réservé au rôle dev et n'est pas visible par les comptes admin standards.",
  },
  {
    question: "Les données des élèves sont-elles protégées ?",
    answer:
      "Oui. Minimisation des données collectées (pas de photos). QR code non prévisible. Authentification par session cookie sécurisée. Row Level Security (RLS) sur toutes les tables PostgreSQL. Clés service_role uniquement côté serveur. Journal d'audit append-only. Aucune donnée sensible de paiement stockée. Conformité aux bonnes pratiques pour données de mineurs.",
  },
  {
    question: "Quelle est la différence entre la PWA et l'application mobile ?",
    answer:
      "La PWA (Scanner) s'installe depuis le navigateur, utilise la caméra via BarcodeDetector natif (fallback html5-qrcode), fonctionne hors ligne avec IndexedDB. L'application mobile (React Native/Expo) utilise le scan natif, même file hors ligne, synchronisation au premier plan. Les deux partagent la même API et la même file de synchronisation.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section id="faq" className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-bg" aria-labelledby="faq-title">
      <div className="max-w-3xl mx-auto">
        <header className="text-center mb-12 lg:mb-16">
          <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-primary">
            Questions fréquentes
          </p>
          <h2 id="faq-title" className="mb-4 text-3xl sm:text-4xl font-bold leading-tight tracking-tight text-ink">
            FAQ
          </h2>
          <p className="text-lg leading-relaxed text-ink-soft">
            Les réponses aux questions les plus courantes sur UNIVIA.
          </p>
        </header>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <details
              key={index}
              className="bg-surface border border-line rounded-xl overflow-hidden hover:shadow hover:border-line-soft transition-all duration-200"
              open={openIndex === index}
              onToggle={() => toggle(index)}
            >
              <summary className="flex items-center justify-between p-6 cursor-pointer list-none select-none">
                <span className="text-base font-semibold text-ink leading-snug pr-6">{faq.question}</span>
                <span className="flex-shrink-0 flex items-center justify-center w-7 h-7 text-ink-soft transition-transform duration-200" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </span>
              </summary>
              <div className="px-6 pb-6 animate-slide-down">
                <p className="text-base leading-relaxed text-ink-soft">{faq.answer}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}