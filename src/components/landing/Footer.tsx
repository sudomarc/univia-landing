import Link from "next/link";

const currentYear = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="bg-ink text-white/70 py-12 sm:py-16 px-4 sm:px-6 lg:px-8" role="contentinfo">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 lg:gap-12 mb-8 lg:mb-12">
          <div className="max-w-xs">
            <Link href="/" className="flex items-center gap-2 text-white mb-4" aria-label="UNIVIA - Accueil">
              <svg
                className="w-9 h-9 text-primary"
                viewBox="0 0 32 32"
                fill="none"
                aria-hidden="true"
              >
                <rect width="32" height="32" rx="8" fill="currentColor" />
                <path
                  d="M8 16L14 22L24 10"
                  stroke="white"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span className="text-3xl font-bold tracking-tight text-white">UNIVIA</span>
            </Link>
            <p className="mb-4 text-sm leading-relaxed text-white/60">
              Système intelligent de gestion des présences scolaires par QR code.
            </p>
            <p className="text-sm font-semibold text-white/50">
              Conakry, Guinée
            </p>
          </div>

          <nav className="md:col-span-1" aria-labelledby="footer-nav-title">
            <h3 id="footer-nav-title" className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
              Navigation
            </h3>
            <ul className="list-none m-0 p-0 space-y-3">
              <li><Link href="#accueil" className="text-sm text-white/70 hover:text-white transition-colors">Accueil</Link></li>
              <li><Link href="#fonctionnalites" className="text-sm text-white/70 hover:text-white transition-colors">Fonctionnalités</Link></li>
              <li><Link href="#comment-ca-marche" className="text-sm text-white/70 hover:text-white transition-colors">Comment ça marche</Link></li>
              <li><Link href="#applications" className="text-sm text-white/70 hover:text-white transition-colors">Applications</Link></li>
              <li><Link href="#videos" className="text-sm text-white/70 hover:text-white transition-colors">Démonstration</Link></li>
              <li><Link href="#faq" className="text-sm text-white/70 hover:text-white transition-colors">FAQ</Link></li>
            </ul>
          </nav>

          <nav className="md:col-span-1" aria-labelledby="footer-access-title">
            <h3 id="footer-access-title" className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
              Accès
            </h3>
            <ul className="list-none m-0 p-0 space-y-3">
              <li><Link href="/login" className="text-sm text-white/70 hover:text-white transition-colors">Espace direction</Link></li>
              <li><Link href="/login" className="text-sm text-white/70 hover:text-white transition-colors">Scanner PWA</Link></li>
              <li><Link href="/login" className="text-sm text-white/70 hover:text-white transition-colors">Application mobile</Link></li>
            </ul>
          </nav>

          <div className="max-w-xs">
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
              Contact
            </h3>
            <address className="not-italic">
              <p className="mb-3 text-sm text-white/70 leading-relaxed">
                <span className="font-semibold text-white">Guinée</span>
              </p>
              <p className="text-sm text-white/70 leading-relaxed">
                <span className="font-semibold text-white">Conakry</span>
              </p>
            </address>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8 border-t border-white/10">
          <p className="text-sm text-white/50">
            &copy; {currentYear} UNIVIA. Tous droits réservés.
          </p>
          <p className="text-xs text-white/40">
            Système de gestion des présences scolaires par QR code — Conakry, Guinée
          </p>
        </div>
      </div>
    </footer>
  );
}