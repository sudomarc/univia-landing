"use client";

import Link from "next/link";

const VERCEL_URL = "https://univiaschool.vercel.app";

/**
 * Bouton "Explorer UNIVIA" qui pointe vers le déploiement Vercel.
 * Ouvre toujours dans un nouvel onglet pour éviter de quitter la page courante.
 */
export default function DynamicExplorerButton() {
  return (
    <Link
      href={VERCEL_URL}
      className="action-button border border-white bg-white text-primary hover:bg-surface-soft"
      target="_blank"
      rel="noopener noreferrer"
    >
      Explorer UNIVIA
      <span aria-hidden="true">→</span>
    </Link>
  );
}
