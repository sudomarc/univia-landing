import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    default: "UNIVIA — Plateforme de gestion universitaire",
    template: "%s | UNIVIA",
  },
  description:
    "UNIVIA centralise les opérations académiques, administratives et financières essentielles des universités et instituts supérieurs. Suivi des étudiants, gestion des frais, présences par QR code et tableaux de bord.",
  applicationName: "UNIVIA",
  keywords: [
    "UNIVIA",
    "gestion universitaire",
    "SaaS établissement",
    "suivi étudiants",
    "administration scolaire",
    "Conakry",
    "Guinée",
  ],
  openGraph: {
    title: "UNIVIA — Plateforme de gestion universitaire",
    description:
      "Centralisation des opérations académiques, administratives et financières pour les universités et instituts supérieurs.",
    type: "website",
    locale: "fr_GN",
    siteName: "UNIVIA",
  },
  twitter: {
    card: "summary",
    title: "UNIVIA — Plateforme de gestion universitaire",
    description:
      "Centralisation des opérations académiques, administratives et financières pour les établissements d'enseignement supérieur.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

import Header from "@/components/landing/Header";
import Hero from "@/components/landing/Hero";
import HowItWorks from "@/components/landing/HowItWorks";
import Features from "@/components/landing/Features";
import Applications from "@/components/landing/Applications";
import Connectivity from "@/components/landing/Connectivity";
import TargetAudience from "@/components/landing/TargetAudience";
import Security from "@/components/landing/Security";
import FAQ from "@/components/landing/FAQ";
import CTA from "@/components/landing/CTA";
import Footer from "@/components/landing/Footer";

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main-content">
        Aller au contenu principal
      </a>
      <Header />
      <main id="main-content">
        <Hero />
        <HowItWorks />
        <Features />
        <Applications />
        <Connectivity />
        <TargetAudience />
        <Security />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
