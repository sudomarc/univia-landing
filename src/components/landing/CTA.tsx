import Link from "next/link";

export default function CTA() {
  return (
    <section id="contact" className="relative py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-primary overflow-hidden" aria-labelledby="cta-title">
      <div className="absolute top-[-150px] right-[-100px] w-[400px] h-[400px] rounded-full bg-white/5 pointer-events-none" />
      <div className="absolute bottom-[-100px] left-[-80px] w-[300px] h-[300px] rounded-full bg-white/3 pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto">
        <div className="flex flex-col items-center text-center gap-8">
          <div className="max-w-2xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-white/70">
              Prêt à commencer ?
            </p>
            <h2 id="cta-title" className="mb-4 text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight tracking-tight text-white">
              Rejoignez les établissements qui modernisent leur suivi des présences
            </h2>
            <p className="text-lg leading-relaxed text-white/85">
              UNIVIA est déployé et opérationnel. Accédez à votre espace direction
              ou demandez une démonstration adaptée à votre établissement.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full">
            <Link
              href="/login"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-semibold rounded-xl bg-white text-primary shadow-sm hover:bg-surface-soft transition-all min-h-touch"
            >
              Accéder à mon espace direction
            </Link>
            <Link
              href="#accueil"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-semibold rounded-xl bg-transparent text-white border-2 border-white/50 hover:bg-white/10 hover:border-white transition-all min-h-touch"
            >
              Retour en haut
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}