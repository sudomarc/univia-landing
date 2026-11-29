import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "UNIVIA — Le suivi des présences scolaires",
    template: "%s | UNIVIA",
  },
  description:
    "UNIVIA accompagne les établissements dans le pointage par carte QR et le suivi des présences, avec des outils web et mobile pensés pour les équipes scolaires.",
  applicationName: "UNIVIA",
  keywords: [
    "UNIVIA",
    "gestion scolaire",
    "pointage QR",
    "suivi des présences",
    "établissement scolaire",
    "Conakry",
    "Guinée",
  ],
  openGraph: {
    title: "UNIVIA — Le suivi des présences scolaires",
    description:
      "Cartes QR, pointage des élèves et suivi des présences dans un espace pensé pour les équipes des établissements.",
    type: "website",
    locale: "fr_GN",
    siteName: "UNIVIA",
  },
  twitter: {
    card: "summary",
    title: "UNIVIA — Le suivi des présences scolaires",
    description:
      "Cartes QR, pointage des élèves et suivi des présences pour les établissements scolaires.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
