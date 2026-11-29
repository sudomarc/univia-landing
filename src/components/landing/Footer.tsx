const footerGroups = [
  {
    title: "Découvrir",
    links: [
      { href: "#fonctionnement", label: "Fonctionnement" },
      { href: "#fonctions", label: "Fonctionnalités" },
      { href: "#applications", label: "Applications" },
    ],
  },
  {
    title: "Informations",
    links: [
      { href: "#hors-ligne", label: "Mode hors ligne" },
      { href: "#securite", label: "Sécurité et accès" },
      { href: "#faq", label: "Questions fréquentes" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-top">
          <div className="footer-brand">
            <a
              className="footer-logo"
              href="#accueil"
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
              href="https://univiaschool.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
            >
              Ouvrir UNIVIA
              <span aria-hidden="true">↗</span>
            </a>
          </div>

          <div className="footer-navigation">
            {footerGroups.map((group) => (
              <nav
                className="footer-navigation-group"
                key={group.title}
                aria-label={group.title}
              >
                <h2>{group.title}</h2>
                <ul>
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <a href={link.href}>{link.label}</a>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        <div className="footer-bottom">
          <p>© UNIVIA. Tous droits réservés.</p>
          <a href="#accueil">
            Retour en haut
            <span aria-hidden="true">↑</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
