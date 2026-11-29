import React from "react";

interface FooterLink {
  href: string;
  label: string;
}

interface FooterGroup {
  title: string;
  links: readonly FooterLink[];
}

const footerGroups: readonly FooterGroup[] = [
  {
    title: "Découvrir",
    links: [
      { href: "#how-it-works", label: "Fonctionnement" },
      { href: "#features", label: "Fonctionnalités" },
      { href: "#applications", label: "Applications" },
    ],
  },
  {
    title: "Informations",
    links: [
      { href: "#connectivity", label: "Mode hors ligne" },
      { href: "#security", label: "Sécurité et accès" },
      { href: "#faq", label: "Questions fréquentes" },
    ],
  },
] as const;

const APP_URL = process.env.NEXT_PUBLIC_APP_URL ?? "https://univiaschool.vercel.app";

function FooterInner(): React.ReactElement {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-top">
          <div className="footer-brand">
            <a
              className="footer-logo"
              href="#home"
              aria-label="UNIVIA, retour à l’accueil"
            >
              <span className="footer-logo-mark" aria-hidden="true">
                <svg viewBox="0 0 32 32" fill="none">
                  <path
                    d="M7 16.5 13 22l12-13"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <span className="footer-logo-name">UNIVIA</span>
            </a>

            <p className="footer-tagline">
              Le pointage par carte QR et le suivi des présences scolaires,
              réunis dans un espace clair.
            </p>

            <a
              className="footer-app-link"
              href={APP_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Ouvrir UNIVIA
              <span aria-hidden="true">↗</span>
            </a>
          </div>

          <div className="footer-navigation">
            {footerGroups.map((group) => (
              <nav className="footer-navigation-group" key={group.title}>
                <h2>{group.title}</h2>
                <ul>
                  {group.links.map((link) => (
                    <li key={`${group.title}-${link.href}`}>
                      <a href={link.href}>{link.label}</a>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        <div className="footer-bottom">
          <small>© UNIVIA. Tous droits réservés.</small>
          <a href="#home" aria-label="Retour en haut de la page">
            Retour en haut
            <span aria-hidden="true">↑</span>
          </a>
        </div>
      </div>
    </footer>
  );
}

FooterInner.displayName = "Footer";

export default React.memo(FooterInner);
