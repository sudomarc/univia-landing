import Link from "next/link";

const footerGroups = [
  {
    title: "Découvrir",
    links: [
      { href: "#accueil", label: "Accueil" },
      { href: "#comment-ca-marche", label: "Fonctionnement" },
      { href: "#fonctionnalites", label: "Fonctionnalités" },
      { href: "#applications", label: "Applications" },
    ],
  },
  {
    title: "En savoir plus",
    links: [
      { href: "#connectivite", label: "Mode hors ligne" },
      { href: "#securite", label: "Sécurité et accès" },
      { href: "#pour-qui", label: "Publics concernés" },
      { href: "#faq", label: "Questions fréquentes" },
    ],
  },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer px-5 py-14 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 border-b border-white/10 pb-10 md:grid-cols-[1.5fr_1fr_1fr]">
          <div className="max-w-sm">
            <Link href="#accueil" className="mb-4 inline-flex items-center gap-2.5 text-white" aria-label="UNIVIA — Retour à l’accueil">
              <span className="brand-mark bg-white text-primary" aria-hidden="true">
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
                  <path d="m5 12.5 4.2 4.2L19.5 6.5" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <span className="text-2xl font-extrabold tracking-[-0.055em]">UNIVIA</span>
            </Link>
            <p className="mb-4 max-w-xs text-sm leading-relaxed text-white/65">
              Une solution de pointage par QR code et de suivi des présences
              pour accompagner les établissements scolaires.
            </p>
            <p className="text-sm font-semibold text-white/55">Conakry, Guinée</p>
          </div>

          {footerGroups.map((group) => (
            <nav key={group.title} aria-label={group.title}>
              <h2 className="mb-4 text-xs font-extrabold uppercase tracking-[0.14em] text-white">
                {group.title}
              </h2>
              <ul className="m-0 grid list-none gap-3 p-0">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="footer-link">{link.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="flex flex-col gap-3 pt-6 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p className="m-0">© {currentYear} UNIVIA. Tous droits réservés.</p>
          <a href="#accueil" className="footer-link">Retour en haut ↑</a>
        </div>
      </div>
    </footer>
  );
}
