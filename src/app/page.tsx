import Header from "@/components/landing/Header";
import Hero from "@/components/landing/Hero";
import HowItWorks from "@/components/landing/HowItWorks";
import Features from "@/components/landing/Features";
import Applications from "@/components/landing/Applications";
import VideoSection from "@/components/landing/VideoSection";
import TargetAudience from "@/components/landing/TargetAudience";
import Connectivity from "@/components/landing/Connectivity";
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
      <main id="main-content" className="flex-1">
        <Hero />
        <HowItWorks />
        <Features />
        <Applications />
        <VideoSection />
        <TargetAudience />
        <Connectivity />
        <Security />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
