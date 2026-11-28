import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "UNIVIA — Gestion des présences scolaires",
    template: "%s | UNIVIA",
  },
  description:
    "UNIVIA aide les établissements scolaires à organiser le pointage par carte QR, consulter les présences et centraliser le suivi administratif.",
  applicationName: "UNIVIA",
  openGraph: {
    title: "UNIVIA — Gestion des présences scolaires",
    description:
      "Pointage par carte QR, suivi des présences et outils de gestion pour les établissements scolaires.",
    type: "website",
    locale: "fr_GN",
    siteName: "UNIVIA",
  },
  twitter: {
    card: "summary",
    title: "UNIVIA — Gestion des présences scolaires",
    description:
      "Pointage par carte QR, suivi des présences et outils de gestion pour les établissements scolaires.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr">
      <body className="site-body min-h-screen flex flex-col">{children}</body>
    </html>
  );
}
