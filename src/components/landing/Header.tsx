"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

const navLinks = [
  { href: "#accueil", label: "Accueil" },
  { href: "#fonctionnalites", label: "Fonctionnalités" },
  { href: "#comment-ca-marche", label: "Comment ça marche" },
  { href: "#applications", label: "Applications" },
  { href: "#videos", label: "Démonstration" },
  { href: "#faq", label: "FAQ" },
];

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMenu = () => setIsMenuOpen((prev) => !prev);
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-line transition-all duration-200 ${
        isScrolled ? "shadow-sm bg-white/98" : ""
      } ${isMenuOpen ? "menu-open" : ""}`}
      role="banner"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2 text-primary shrink-0" aria-label="UNIVIA - Accueil">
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
          <span className="text-3xl font-bold tracking-tight text-primary">UNIVIA</span>
        </Link>

        <nav className="hidden md:block" role="navigation" aria-label="Navigation principale">
          <ul className="flex items-center gap-8 list-none m-0 p-0">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-sm font-semibold text-ink hover:text-primary transition-colors relative pb-1 after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-primary after:scale-x-0 after:origin-right after:transition-transform hover:after:scale-x-100 hover:after:origin-left"
                  onClick={closeMenu}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden md:flex items-center gap-2">
          <a
            href="/login"
            className="px-4 py-2 text-sm font-semibold text-ink border border-line rounded-lg hover:bg-surface-soft hover:border-line-soft transition-all min-h-touch whitespace-nowrap"
            onClick={closeMenu}
          >
            Connexion
          </a>
          <a
            href="/login"
            className="px-4 py-2 text-sm font-semibold text-white bg-primary rounded-lg hover:bg-primary-hover shadow-sm transition-all min-h-touch whitespace-nowrap"
            onClick={closeMenu}
          >
            Accéder à mon espace
          </a>
        </div>

        <button
          className="md:hidden flex items-center justify-center w-11 h-11 bg-transparent border-none cursor-pointer p-0 shrink-0"
          onClick={toggleMenu}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-menu"
          aria-label={isMenuOpen ? "Fermer le menu" : "Ouvrir le menu"}
        >
          <span className="flex flex-col justify-center gap-1.5 w-6 h-5 relative" aria-hidden="true">
            <span className={`block w-full h-0.5 bg-ink rounded transition-all duration-200 origin-center ${isMenuOpen ? "translate-y-2 rotate-45" : ""}`} />
            <span className={`block w-full h-0.5 bg-ink rounded transition-all duration-200 ${isMenuOpen ? "opacity-0" : ""}`} />
            <span className={`block w-full h-0.5 bg-ink rounded transition-all duration-200 origin-center ${isMenuOpen ? "-translate-y-2 -rotate-45" : ""}`} />
          </span>
        </button>
      </div>

      <div id="mobile-menu" className="md:hidden absolute top-18 left-0 right-0 bg-white border-b border-line shadow-lg p-4 animate-slide-down" role="navigation" aria-label="Menu mobile">
        <ul className="list-none m-0 p-0 flex flex-col gap-2">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="block px-3 py-3 text-base font-semibold text-ink rounded-lg hover:bg-surface-soft hover:text-primary transition-all"
                onClick={closeMenu}
              >
                {link.label}
              </a>
            </li>
          ))}
          <li className="flex flex-col gap-2 mt-4 pt-4 border-t border-line">
            <a
              href="/login"
              className="w-full px-4 py-3 text-base font-semibold text-ink border border-line rounded-lg hover:bg-surface-soft hover:border-line-soft transition-all text-center"
              onClick={closeMenu}
            >
              Connexion
            </a>
            <a
              href="/login"
              className="w-full px-4 py-3 text-base font-semibold text-white bg-primary rounded-lg hover:bg-primary-hover shadow-sm transition-all text-center"
              onClick={closeMenu}
            >
              Accéder à mon espace
            </a>
          </li>
        </ul>
      </div>

      <style jsx>{`
        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-slide-down {
          animation: slideDown 0.2s ease;
        }
      `}</style>
    </header>
  );
}