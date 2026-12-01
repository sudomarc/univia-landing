import Header from "./Header";
import Hero from "./Hero";
import Features from "./Features";
import HowItWorks from "./HowItWorks";
import TargetAudience from "./TargetAudience";
import Security from "./Security";
import FAQ from "./FAQ";
import CTA from "./CTA";
import Footer from "./Footer";

export default function PublicLanding() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: "UNIVIA",
            url: "https://univia.page.gd/",
            description:
              "Outil de suivi des présences, des dossiers étudiants et du pointage QR pour les établissements d’enseignement.",
            inLanguage: "fr-GN",
          }),
        }}
      />
      <a className="skip-link" href="#main-content">Aller au contenu principal</a>
      <Header />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <Features />
        <HowItWorks />
        <TargetAudience />
        <Security />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
