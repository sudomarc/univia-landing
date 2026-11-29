const footerGroups = [
  {
    title: "La plateforme",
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
      { href: "#securite", label: "Données et accès" },
      { href: "#faq", label: "Questions fréquentes" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-main">
          <div className="footer-brand-block">
            <a className="brand brand--footer" href="#accueil" aria-label="UNIVIA, retour en haut">
              <span className="brand-symbol" aria-hidden="true">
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
              <span className="brand-word">UNIVIA</span>
            </a>
            <p>
              Le pointage par carte QR et le suivi des présences, pensés pour
              les établissements scolaires.
            </p>
            <span className="footer-location">Conakry · Guinée</span>
          </div>

          {footerGroups.map((group) => (
            <nav className="footer-group" key={group.title} aria-label={group.title}>
              <h2>{group.title}</h2>
              {group.links.map((link) => (
                <a href={link.href} key={link.href}>{link.label}</a>
              ))}
            </nav>
          ))}
        </div>

        <div className="footer-bottom">
          <span>© UNIVIA. Tous droits réservés.</span>
          <a href="#accueil">Retour en haut ↑</a>
        </div>
      </div>
    </footer>
  );
}
