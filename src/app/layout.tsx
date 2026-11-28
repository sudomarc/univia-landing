import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "UNIVIA — Système intelligent de gestion des présences scolaires par QR code",
  description:
    "UNIVIA modernise le pointage scolaire grâce aux cartes QR code, au suivi en temps réel des présences et à un tableau de bord centralisé pour les établissements en Guinée.",
  openGraph: {
    title: "UNIVIA — Présence scolaire par QR code",
    description:
      "Suivi des présences scolaires par QR code : scan en salle, tableau de bord direction, fonctionnement hors ligne.",
    type: "website",
    locale: "fr_GN",
    siteName: "UNIVIA",
  },
  twitter: {
    card: "summary_large_image",
    title: "UNIVIA — Présence scolaire par QR code",
    description:
      "Système intelligent de gestion des présences scolaires par QR code pour établissements en Guinée.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-bg text-ink">{children}</body>
    </html>
  );
}