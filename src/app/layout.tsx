import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

const siteUrl = "https://univia.page.gd";
const siteDescription =
  "UNIVIA facilite le pointage scolaire par carte QR et le suivi des présences pour les établissements.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "UNIVIA — Pointage scolaire et suivi des présences",
    template: "%s | UNIVIA",
  },
  description: siteDescription,
  applicationName: "UNIVIA",
  alternates: {
    canonical: "/",
  },
  keywords: [
    "UNIVIA",
    "pointage QR",
    "suivi des présences",
    "cartes QR scolaires",
    "établissement scolaire",
    "Conakry",
    "Guinée",
  ],
  openGraph: {
    title: "UNIVIA — Pointage scolaire et suivi des présences",
    description: siteDescription,
    type: "website",
    locale: "fr_GN",
    siteName: "UNIVIA",
    url: siteUrl,
  },
  twitter: {
    card: "summary",
    title: "UNIVIA — Pointage scolaire et suivi des présences",
    description: siteDescription,
  },
  robots: {
    index: true,
    follow: true,
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      name: "UNIVIA",
      url: siteUrl,
      description: siteDescription,
    },
    {
      "@type": "WebSite",
      name: "UNIVIA",
      url: siteUrl,
      inLanguage: "fr-GN",
    },
  ],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        {children}
      </body>
    </html>
  );
}
