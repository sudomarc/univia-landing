"use client";

import React, { useEffect, useRef, useState } from "react";
import ExploreUniviaLink from "@/components/landing/DynamicExplorerButton";

interface NavLink {
  id: string;
  href: string;
  label: string;
}

const navLinks: readonly NavLink[] = [
  { id: "how-it-works", href: "#how-it-works", label: "Fonctionnement" },
  { id: "features", href: "#features", label: "Fonctionnalités" },
  { id: "applications", href: "#applications", label: "Applications" },
  { id: "connectivity", href: "#connectivity", label: "Hors ligne" },
  { id: "faq", href: "#faq", label: "FAQ" },
] as const;

function Header(): React.ReactElement {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("home");
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLElement>(null);
  const frameRef = useRef<number>(0);
  const didSetOverflowRef = useRef(false);

  // Track active section for aria-current
  useEffect(() => {
    const sectionIds = ["home", ...navLinks.map((l) => l.href.slice(1))];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-20% 0px -60% 0px", threshold: 0 }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    didSetOverflowRef.current = true;

    const getFocusableItems = () =>
      // Assumption: menu content is static (no dynamic additions/removals while open)
      Array.from(
        menuRef.current?.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled])',
        ) ?? [],
      );

    frameRef.current = window.requestAnimationFrame(() => {
      getFocusableItems()[0]?.focus();
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
        menuButtonRef.current?.focus();
        return;
      }

      if (event.key !== "Tab") return;

      const items = getFocusableItems();
      const first = items[0];
      const last = items[items.length - 1];

      if (!first || !last) return;

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    const handleResize = () => {
      if (window.matchMedia("(min-width: 900px)").matches) {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize);

    return () => {
      if (frameRef.current) {
        window.cancelAnimationFrame(frameRef.current);
      }
      document.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
      if (didSetOverflowRef.current) {
        document.body.style.overflow = previousOverflow;
        didSetOverflowRef.current = false;
      }
    };
  }, [isMenuOpen]);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className="site-header">
      <div className="header-inner">
        <a className="brand" href="#home" onClick={closeMenu} aria-label="UNIVIA, accueil">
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

        <nav className="desktop-nav" aria-label="Navigation principale">
          {navLinks.map((link) => (
            <a
              href={link.href}
              key={link.id}
              aria-current={activeSection === link.id ? "page" : undefined}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="header-action">
          <ExploreUniviaLink />
        </div>

        <button
          ref={menuButtonRef}
          className="menu-toggle"
          type="button"
          aria-expanded={isMenuOpen}
          aria-controls="mobile-menu"
          aria-label={isMenuOpen ? "Fermer le menu" : "Ouvrir le menu"}
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            {isMenuOpen ? (
              <path d="m6 6 12 12M18 6 6 18" />
            ) : (
              <path d="M3 7h18M3 12h18M3 17h18" />
            )}
          </svg>
        </button>
      </div>

      <nav
        id="mobile-menu"
        ref={menuRef}
        className="mobile-menu"
        aria-label="Navigation mobile"
        hidden={!isMenuOpen}
      >
        {navLinks.map((link) => (
          <a href={link.href} key={link.id} onClick={closeMenu}>
            {link.label}
          </a>
        ))}
        <div className="mobile-menu-action" onClick={closeMenu}>
          <ExploreUniviaLink />
        </div>
      </nav>
    </header>
  );
}

Header.displayName = "Header";

export default React.memo(Header);
