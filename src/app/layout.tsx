import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

const siteUrl = "https://univia.page.gd";
const siteDescription =
  "UNIVIA est une plateforme numérique destinée aux universités, instituts universitaires et écoles supérieures. Elle accompagne l’organisation du campus, le suivi des présences et l’évolution des services universitaires.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "UNIVIA — La plateforme numérique de l’enseignement supérieur",
    template: "%s | UNIVIA",
  },
  description: siteDescription,
  applicationName: "UNIVIA",
  alternates: {
    canonical: "/",
  },
  keywords: [
    "UNIVIA",
    "gestion universitaire",
    "plateforme enseignement supérieur",
    "université",
    "institut supérieur",
    "scolarité",
    "présences QR",
    "cartes étudiantes",
    "Guinée",
    "Conakry",
  ],
  openGraph: {
    title: "UNIVIA — La plateforme numérique de l’enseignement supérieur",
    description: siteDescription,
    type: "website",
    locale: "fr_GN",
    siteName: "UNIVIA",
    url: siteUrl,
  },
  twitter: {
    card: "summary",
    title: "UNIVIA — La plateforme numérique de l’enseignement supérieur",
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
      areaServed: {
        "@type": "Country",
        name: "Guinée",
      },
    },
    {
      "@type": "WebSite",
      name: "UNIVIA",
      url: siteUrl,
      inLanguage: "fr-GN",
      description: siteDescription,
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
